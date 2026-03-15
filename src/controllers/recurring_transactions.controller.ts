import { Request, Response } from 'express';
import * as RecurringService from '../services/recurring_transactions.service';

export function getAll(req: Request, res: Response) {
  try {
    const data = RecurringService.getAll();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: 'Erro ao buscar mensalidades.' });
  }
}

export function create(req: Request, res: Response) {
  try {
    const result = RecurringService.create(req.body);
    if (result.error) return res.status(400).json(result);
    res.json({ id: result.id });
  } catch (e) {
    res.status(500).json({ error: 'Erro ao criar mensalidade.' });
  }
}

export function remove(req: Request, res: Response) {
  try {
    const result = RecurringService.remove(req.params.id);
    if (result.error) return res.status(400).json(result);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: 'Erro ao remover mensalidade.' });
  }
}
