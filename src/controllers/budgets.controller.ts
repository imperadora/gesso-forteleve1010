import { Request, Response } from 'express';
import * as BudgetsService from '../services/budgets.service';

export function getAll(req: Request, res: Response) {
  try {
    const data = BudgetsService.getAll();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: 'Erro ao buscar orçamentos.' });
  }
}

export function create(req: Request, res: Response) {
  try {
    const result = BudgetsService.create(req.body);
    if (result.error) return res.status(400).json(result);
    res.json({ id: result.id });
  } catch (e) {
    res.status(500).json({ error: 'Erro ao criar orçamento.' });
  }
}

export function remove(req: Request, res: Response) {
  try {
    const result = BudgetsService.remove(req.params.id);
    if (result.error) return res.status(400).json(result);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: 'Erro ao remover orçamento.' });
  }
}
