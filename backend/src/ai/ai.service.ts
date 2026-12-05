
import {
    Injectable,
    InternalServerErrorException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { SuggestPriorityDto } from './dto/suggest-priority.dto.js';
import { parseAiPriority } from './ai.utils.js';

@Injectable()
export class AiService {
    constructor(private configService: ConfigService) { }

    async suggestPriority(dto: SuggestPriorityDto) {
        const apiKey = this.configService.get<string>('AI_API_KEY');
        const apiUrl = this.configService.get<string>('AI_API_URL');
        const model = this.configService.get<string>('AI_MODEL');

        if (!apiKey || !apiUrl || !model) {
            throw new InternalServerErrorException(
                'Konfigurasi AI belum lengkap',
            );
        }

        try {
            const response = await axios.post(
                apiUrl,
                {
                    model,
                    messages: [
                        {
                            role: 'system',
                            content:
                                'Kamu adalah asisten manajemen tugas. Tentukan prioritas tugas menjadi low, medium, atau high. Berikan alasan singkat. Jawab hanya dalam format JSON dengan properti priority dan reason.',
                        },
                        {
                            role: 'user',
                            content: `Judul tugas: ${dto.title}
Deskripsi: ${dto.description || 'Tidak ada deskripsi'}`,
                        },
                    ],
                    response_format: {
                        type: 'json_object',
                    },
                },
                {
                    headers: {
                        Authorization: `Bearer ${apiKey}`,
                        'Content-Type': 'application/json',
                    },
                },
            );

            return parseAiPriority(response.data);
        } catch (error) {
            console.error('AI Service Error:', error);

            throw new InternalServerErrorException(
                'Gagal mendapatkan rekomendasi AI',
            );
        }
    }
}
