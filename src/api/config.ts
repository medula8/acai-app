/**
 * Configuração da API
 * 
 * Para desenvolvimento:
 * - iOS Simulator: use 'localhost' ou '127.0.0.1'
 * - Android Emulator: use '10.0.2.2' (mapeia para localhost do host)
 * - Dispositivo físico: use o IP da máquina na rede local
 */

// Altere para o IP da sua máquina se estiver testando em dispositivo físico
const API_URL = 'http://localhost:3335';

export const config = {
    apiUrl: API_URL,
    endpoints: {
        products: '/products',
    }
};

export default config;
