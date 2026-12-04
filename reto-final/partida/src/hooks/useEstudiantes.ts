import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';
import type { NuevoEstudiante, Estudiante } from '../types';

export const claves = {
  todos: ['estudiantes'] as const,
  detalle: (id: number) => ['estudiantes', id] as const,
};

export function useLista() {
  return useQuery({
    queryKey: claves.todos,
    queryFn: async () => (await api.get<Estudiante[]>('/estudiantes')).data,
  });
}

export function useDetalle(id: number) {
  return useQuery({
    queryKey: claves.detalle(id),
    queryFn: async () => (await api.get<Estudiante>(`/estudiantes/${id}`)).data,
  });
}

export function useCrear() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (nuevo: NuevoEstudiante) => (await api.post<Estudiante>('/estudiantes', nuevo)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: claves.todos }),
  });
}
