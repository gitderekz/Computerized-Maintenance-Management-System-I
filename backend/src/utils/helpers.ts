import { v4 as uuidv4 } from 'uuid';

export const generateAssetTag = (): string => {
  const num = Math.floor(Math.random() * 999999) + 1;
  return `AST-${String(num).padStart(6, '0')}`;
};

export const generateWorkOrderNumber = (): string => {
  const year = new Date().getFullYear();
  const num = Math.floor(Math.random() * 999999) + 1;
  return `WO-${year}-${String(num).padStart(6, '0')}`;
};

export const generateRequestNumber = (): string => {
  const year = new Date().getFullYear();
  const num = Math.floor(Math.random() * 999999) + 1;
  return `MR-${year}-${String(num).padStart(6, '0')}`;
};

export const generateOrderNumber = (prefix: string): string => {
  const year = new Date().getFullYear();
  const num = Math.floor(Math.random() * 999999) + 1;
  return `${prefix}-${year}-${String(num).padStart(6, '0')}`;
};

export const generateUUID = (): string => {
  return uuidv4();
};

export const calculateDuration = (start: Date, end: Date): number => {
  return Math.round((end.getTime() - start.getTime()) / 60000);
};

export const sanitizeFileName = (fileName: string): string => {
  return fileName
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .toLowerCase();
};

export const getFileExtension = (fileName: string): string => {
  return fileName.split('.').pop()?.toLowerCase() || '';
};

export const isImageFile = (mimeType: string): boolean => {
  return ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'].includes(mimeType);
};

export const isPdfFile = (mimeType: string): boolean => {
  return mimeType === 'application/pdf';
};

export const isVideoFile = (mimeType: string): boolean => {
  return ['video/mp4', 'video/mpeg', 'video/webm', 'video/quicktime'].includes(mimeType);
};

export const paginateResponse = (rows: any[], count: number, page: number, limit: number) => {
  return {
    data: rows,
    pagination: {
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
      hasNextPage: page * limit < count,
      hasPrevPage: page > 1,
    },
  };
};

export const successResponse = (message: string, data: any = null, statusCode: number = 200) => {
  return {
    success: true,
    message,
    data,
    statusCode,
  };
};

export const errorResponse = (message: string, errors: any = null, statusCode: number = 400) => {
  return {
    success: false,
    message,
    errors,
    statusCode,
  };
};
