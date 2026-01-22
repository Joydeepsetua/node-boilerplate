# API Routes Structure

This directory contains all API routes organized by version.

## Structure

```
routes/
├── index.ts          # Main router that mounts versioned routes
├── v1/               # API version 1 routes
│   ├── index.ts      # v1 main router
│   ├── users.ts      # Example: User routes
│   └── ...           # Other v1 route modules
└── v2/               # API version 2 routes (future)
    ├── index.ts
    └── ...
```

## API Endpoints

### Base URL
- Development: `http://localhost:3000`
- Production: `https://your-domain.com`

### Version 1 (v1)
All v1 endpoints are prefixed with `/api/v1`

#### Available Endpoints:
- `GET /api/v1/` - API information
- `GET /api/v1/health` - Health check with database status
- `GET /api/v1/users` - Get all users (example)
- `GET /api/v1/users/:id` - Get user by ID (example)
- `POST /api/v1/users` - Create user (example)
- `PUT /api/v1/users/:id` - Update user (example)
- `DELETE /api/v1/users/:id` - Delete user (example)

## Adding New Routes

### Step 1: Create a new route file in v1
Create a new file in `src/routes/v1/` directory, e.g., `products.ts`:

```typescript
import { Router, Request, Response } from 'express';
import { successResponse } from '../../utils/response';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  successResponse(res, 'Products retrieved successfully', []);
});

export default router;
```

### Step 2: Mount the route in v1/index.ts
```typescript
import productRoutes from './products';
router.use('/products', productRoutes);
```

### Step 3: Access the route
Your new endpoint will be available at: `GET /api/v1/products`

## Creating a New API Version

When you need to create v2:

1. Create `src/routes/v2/` directory
2. Create `src/routes/v2/index.ts` with v2 routes
3. Mount it in `src/routes/index.ts`:
   ```typescript
   import v2Routes from './v2';
   app.use('/api/v2', v2Routes);
   ```

## Best Practices

1. **Keep routes thin** - Move business logic to controllers/services
2. **Use consistent naming** - Follow RESTful conventions
3. **Version your breaking changes** - Use new version instead of modifying existing
4. **Document your endpoints** - Add JSDoc comments or use Swagger
5. **Use response utilities** - Always use `successResponse` and `errorResponse` from `utils/response`

