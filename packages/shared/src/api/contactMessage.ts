import type { ContactMessageCreate } from '../types/contactMessage';

export type CreateContactMessageDto = ContactMessageCreate;

export interface UpdateContactMessageDto {
  read?: boolean;
}
