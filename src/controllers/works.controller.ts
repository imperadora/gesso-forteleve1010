import { Request, Response } from 'express';
import * as WorksService from '../services/works.service';

export function getAll(req: Request, res: Response) {
  try {
    const works = WorksService.getAll();
    res.json(works);
  } catch (e) {
    res.status(500).json({ error: 'Erro ao buscar obras.' });
  }
}

export function create(req: Request, res: Response) {
  try {
    const result = WorksService.create(req.body);
    if (result.error) return res.status(400).json(result);
    res.json({ id: result.id });
  } catch (e) {
    res.status(500).json({ error: 'Erro ao registrar obra.' });
  }
}

export function update(req: Request, res: Response) {
  try {
    const result = WorksService.update(req.params.id, req.body);
    if (result.error) return res.status(400).json(result);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: 'Erro ao atualizar obra.' });
  }
}

export function remove(req: Request, res: Response) {
  try {
    const result = WorksService.remove(req.params.id);
    if (result.error) return res.status(400).json(result);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: 'Erro ao remover obra.' });
  }
}
