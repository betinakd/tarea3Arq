export interface Customer {
id: string;
name: string;
email: string;
membership: 'bronze' | 'silver' | 'gold' | 'platinum';
address: string;
isActive: boolean;
}
