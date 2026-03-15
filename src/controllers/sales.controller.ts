import { Request, Response } from 'express';
import * as SalesService from '../services/sales.service';

export function getAll(req: Request, res: Response) {
  try {
    const sales = SalesService.getAll();
    res.json(sales);
  } catch (e) {
    res.status(500).json({ error: 'Erro ao buscar vendas.' });
  }
}

export function create(req: Request, res: Response) {
  try {
    const result = SalesService.create(req.body);
    if (result.error) return res.status(400).json(result);
    res.json({ id: result.id });
  } catch (e) {
    res.status(500).json({ error: 'Erro ao registrar venda.' });
  }
}

export function remove(req: Request, res: Response) {
  try {
    const result = SalesService.remove(req.params.id);
    if (result.error) return res.status(400).json(result);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: 'Erro ao remover venda.' });
  }
}
