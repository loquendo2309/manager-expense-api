class WalletEntity {
    constructor({
        id,
        name,
        type,
        description,
        userId
    }) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.description = description || null;
        this.userId = userId;
    }
}

export default WalletEntity;