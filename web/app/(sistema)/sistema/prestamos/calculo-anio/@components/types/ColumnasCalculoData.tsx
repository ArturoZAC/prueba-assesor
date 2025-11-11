import { ColumnDef } from "@tanstack/react-table";
import { MonthlyTotal } from "./ColumnasCalculoDatabase";

export const monthlyTotalColumns: ColumnDef<MonthlyTotal>[] = [
  {
    accessorKey: 'fecha',
    header: 'Fecha',
  },
  {
    accessorKey: 'totalCapitalSoles',
    header: 'Total Capital (Soles)',
  },
  {
    accessorKey: 'totalCapitalDolares',
    header: 'Total Capital (Dólares)',
  },
  {
    accessorKey: 'totalInteres',
    header: 'Total Interés',
  },
  {
    accessorKey: 'totalCobroTotal',
    header: 'Total Cobro',
  },
  {
    accessorKey: 'totalTc',
    header: 'Total TC',
  },
  {
    accessorKey: 'totalPotencial',
    header: 'Total Potencial',
  },
  {
    accessorKey: 'totalIgv',
    header: 'Total IGV',
  },
  {
    accessorKey: 'totalRendimiento',
    header: 'Total Rendimiento',
  },
  {
    accessorKey: 'totalGanancia',
    header: 'Total Ganancia',
  },
  {
    accessorKey: 'totalDetraccion',
    header: 'Total Detracción',
  },
  {
    accessorKey: 'promedioDias',
    header: 'Promedio Días',
  },
  {
    accessorKey: 'promedioTasa',
    header: 'Promedio Tasa',
  },
];