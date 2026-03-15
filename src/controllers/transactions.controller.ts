import { Request, Response } from 'express';
import * as TransactionsService from '../services/transactions.service';

export function getAll(req: Request, res: Response) {
  try {
    const data = TransactionsService.getAll();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: 'Erro ao buscar transações.' });
  }
}

export function create(req: Request, res: Response) {
  try {
    const result = TransactionsService.create(req.body);
    if (result.error) return res.status(400).json(result);
    res.json({ id: result.id });
  } catch (e) {
    res.status(500).json({ error: 'Erro ao criar transação.' });
  }
}

export function remove(req: Request, res: Response) {
  try {
    const result = TransactionsService.remove(req.params.id);
    if (result.error) return res.status(400).json(result);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: 'Erro ao remover transação.' });
  }
}
