import { Request, Response } from 'express';
import * as MaterialsService from '../services/materials.service';

export function getAll(req: Request, res: Response) {
  try {
    const materials = MaterialsService.getAll();
    res.json(materials);
  } catch (e) {
    res.status(500).json({ error: 'Erro ao buscar materiais.' });
  }
}

export function create(req: Request, res: Response) {
  try {
    const result = MaterialsService.create(req.body);
    if (result.error) return res.status(400).json(result);
    res.json({ id: result.id });
  } catch (e) {
    res.status(500).json({ error: 'Erro ao criar material.' });
  }
}

export function update(req: Request, res: Response) {
  try {
    const result = MaterialsService.update(req.params.id, req.body);
    if (result.error) return res.status(400).json(result);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: 'Erro ao atualizar material.' });
  }
}

export function remove(req: Request, res: Response) {
  try {
    const result = MaterialsService.remove(req.params.id);
    if (result.error) return res.status(400).json(result);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: 'Erro ao remover material.' });
  }
}
