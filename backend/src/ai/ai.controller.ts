
import {
    Body,
    Controller,
    Post,
} from '@nestjs/common';
import { AiService } from './ai.service.js';
import { SuggestPriorityDto } from './dto/suggest-priority.dto.js';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('ai')
export class AiController {
    constructor(private readonly aiService: AiService) { }

    @UseGuards(JwtAuthGuard)
    @Post('suggest-priority')
    suggestPriority(@Body() dto: SuggestPriorityDto) {
        return this.aiService.suggestPriority(dto);
    }
}

