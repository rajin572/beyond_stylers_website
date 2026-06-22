interface IAddress {
    _id: string;
    userId: string;
    type: "home" | "office" | "other";
    address: string;
    country: string;
    city: string;
    postalCode: string;
    isDefault: boolean;
    createdAt: string;
    updatedAt: string;
}

export type { IAddress };
