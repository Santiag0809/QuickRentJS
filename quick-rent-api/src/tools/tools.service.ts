import { Injectable, NotFoundException } from '@nestjs/common';
import { Tool } from './entities/tool.entity';
import { CreateToolDto } from './dto/create-tool.dto';

@Injectable()
export class ToolsService {
  private tools: Tool[] = [];

  create(createToolDto: CreateToolDto) { 
    const newTool: Tool = {
      id: this.tools.length + 1,
      ...createToolDto, 
      isAvailable: true,
    };
    this.tools.push(newTool);
    return newTool;
  }

  findAll() {
    return this.tools;
  }

  findOne(id: number) {
    const tool = this.tools.find(t => t.id === id);
    if (!tool) throw new NotFoundException(`Herramienta con ID ${id} no existe`);
    return tool;
  }

  update(id: number, updateTooDto: any) {
    const toolIndex = this.tools.findIndex(t => t.id === id);
    if (toolIndex === -1) throw new NotFoundException('Herramienta ${id} no encontrada')


    this.tools[toolIndex] = {
      ...this.tools[toolIndex],
      ...updateTooDto
    };

    return this.tools[toolIndex];


  }


  remove(id: number) {
    const toolIndex = this.tools.findIndex(t => t.id === id);
    if (toolIndex === -1) throw new NotFoundException('Herramienta ${id} no encontrada')

    const deletedTool = this.tools[toolIndex];
    this.tools.splice(toolIndex, 1);

    return { message: 'Herramienta ${id} eliminada correctamente', deletedTool };


  }
}