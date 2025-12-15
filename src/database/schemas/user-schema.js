const UserSchema = {
    id: 'string', 
    name: { 
    	type: 'string', 
    	required: true, 
    	minLength: 3
    },
    username: { 
    	type: 'string', 
    	required: true, 
    	minLength: 3, 
    	unique: true 
    },
    email: { 
    	type: 'string', 
    	required: false, 
    	format: 'email' 
    },
    password: { 
    	type: 'string', 
    	required: true, 
    	minLength: 8 
    },
    role: { 
    	type: 'string', 
    	enum: ['user', 'admin'], 
    	default: 'user' 
    },
    avatar: { 
    	type: 'string',
    	required: false, 
    	format: 'url' 
    },
    createdAt: { 
    	type: 'date', 
    	default: Date.now 
    },
};

module.exports = UserSchema;
