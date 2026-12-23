import { useMutation,useQuery,useQueryClient } from '@tanstack/react-query';
import { cancelBooking,createBooking,getBookings } from '@/services/bookingsApi';
import { getSessions } from '@/services/sessionsApi';
export const sessionKey=['sessions'];
export const bookingKey=['bookings'];
export function useSessions(){return useQuery({queryKey:sessionKey,queryFn:getSessions,staleTime:60_000});}
export function useBookings(){return useQuery({queryKey:bookingKey,queryFn:getBookings,staleTime:15_000});}
export function useCreateBooking(){const client=useQueryClient();return useMutation({mutationFn:createBooking,onSuccess:()=>client.invalidateQueries({queryKey:bookingKey})});}
export function useCancelBooking(){const client=useQueryClient();return useMutation({mutationFn:cancelBooking,onSuccess:()=>client.invalidateQueries({queryKey:bookingKey})});}
