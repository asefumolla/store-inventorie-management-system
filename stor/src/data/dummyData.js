// data/dummyData.js

// Import images (you need to add these import statements at the top of your file)
import smartphoneImg from '../assets/OIP (5).webp';
import laptopImg from '../assets/OIP (6).webp';
import tshirtImg from '../assets/download (1).webp';
import jeansImg from '../assets/dress-mannequin-fashion-beautiful-30973423.webp';
import coffeeImg from '../assets/download (2).webp';
import chairImg from '../assets/sofa-displayed-in-high-end-ing-free-photo.jpg';
import bookImg from '../assets/stack-books-260nw-459928708.webp';
import sportsImg from '../assets/OIP (7).webp';
import defaultImg from '../assets/NASCOVER.png';

// ============== USERS ==============
export const dummyUsers = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    phone: '1234567890',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Warehouse Manager',
    email: 'manager@example.com',
    password: 'manager123',
    phone: '1234567891',
    role: 'warehouse_manager',
    createdAt: '2024-01-02T00:00:00Z'
  },
  {
    id: '3',
    name: 'Store Staff',
    email: 'staff@example.com',
    password: 'staff123',
    phone: '1234567892',
    role: 'store_staff',
    createdAt: '2024-01-03T00:00:00Z'
  },
  {
    id: '4',
    name: 'Test Admin',
    email: 'asefumolla43@gmail.com',
    password: 'anypassword',
    phone: '1234567893',
    role: 'admin',
    createdAt: '2024-01-04T00:00:00Z'
  }
];

// ============== CATEGORIES ==============
export const dummyCategories = [
  { 
    id: 'cat1', 
    name: 'Electronics', 
    description: 'Electronic devices and accessories', 
    productCount: 15, 
    status: 'active',
    products: ['prod1', 'prod2'],
    image: defaultImg
  },
  { 
    id: 'cat2', 
    name: 'Clothing', 
    description: 'Apparel and fashion items', 
    productCount: 32, 
    status: 'active',
    products: ['prod3', 'prod4'],
    image: tshirtImg
  },
  { 
    id: 'cat3', 
    name: 'Food & Beverages', 
    description: 'Groceries and drinks', 
    productCount: 28, 
    status: 'active',
    products: ['prod5'],
    image: coffeeImg
  },
  { 
    id: 'cat4', 
    name: 'Furniture', 
    description: 'Home and office furniture', 
    productCount: 10, 
    status: 'active',
    products: ['prod6'],
    image: chairImg
  },
  { 
    id: 'cat5', 
    name: 'Books', 
    description: 'Educational and entertainment books', 
    productCount: 45, 
    status: 'inactive',
    products: [],
    image: bookImg
  },
  { 
    id: 'cat6', 
    name: 'Sports', 
    description: 'Sports equipment and gear', 
    productCount: 18, 
    status: 'active',
    products: [],
    image: sportsImg
  }
];

// ============== PRODUCTS ==============
export const dummyProducts = [
  { 
    id: 'prod1', 
    name: 'Smartphone X', 
    category: 'cat1', 
    categoryName: 'Electronics',
    sku: 'SM-X-001',
    price: 599.99, 
    stock: 50, 
    minStock: 10,
    unit: 'pcs', 
    status: 'active',
    description: 'Latest smartphone with advanced features',
    image: smartphoneImg // Using OIP (5).webp
  },
  { 
    id: 'prod2', 
    name: 'Laptop Pro', 
    category: 'cat1',
    categoryName: 'Electronics', 
    sku: 'LP-P-001',
    price: 1299.99, 
    stock: 25,
    minStock: 5,
    unit: 'pcs', 
    status: 'active',
    description: 'High-performance laptop for professionals',
    image: laptopImg // Using OIP (6).webp
  },
  { 
    id: 'prod3', 
    name: 'T-Shirt', 
    category: 'cat2',
    categoryName: 'Clothing',
    sku: 'TS-001',
    price: 19.99, 
    stock: 200,
    minStock: 50,
    unit: 'pcs', 
    status: 'active',
    description: 'Cotton crew neck t-shirt',
    image: tshirtImg // Using download (1).webp
  },
  { 
    id: 'prod4', 
    name: 'Jeans', 
    category: 'cat2',
    categoryName: 'Clothing',
    sku: 'JN-001',
    price: 49.99, 
    stock: 150,
    minStock: 30,
    unit: 'pcs', 
    status: 'active',
    description: 'Slim fit denim jeans',
    image: jeansImg // Using dress-mannequin-fashion-beautiful-30973423.webp
  },
  { 
    id: 'prod5', 
    name: 'Coffee Beans', 
    category: 'cat3',
    categoryName: 'Food & Beverages',
    sku: 'CB-001',
    price: 12.99, 
    stock: 100,
    minStock: 20,
    unit: 'kg', 
    status: 'active',
    description: 'Premium roasted coffee beans',
    image: coffeeImg // Using download (2).webp
  },
  { 
    id: 'prod6', 
    name: 'Office Chair', 
    category: 'cat4',
    categoryName: 'Furniture',
    sku: 'OC-001',
    price: 199.99, 
    stock: 30,
    minStock: 8,
    unit: 'pcs', 
    status: 'active',
    description: 'Ergonomic office chair',
    image: chairImg // Using sofa-displayed-in-high-end-ing-free-photo.jpg
  }
];

// ============== SUPPLIERS ==============
export const dummySuppliers = [
  { 
    id: 'sup1', 
    name: 'TechSupply Co.', 
    contactPerson: 'John Doe', 
    email: 'john@techsupply.com', 
    phone: '123-456-7890', 
    address: '123 Tech St, Silicon Valley, CA',
    code: 'TSC001',
    city: 'Silicon Valley',
    state: 'CA',
    country: 'US',
    postalCode: '94025',
    website: 'https://techsupply.com',
    taxId: '12-3456789',
    paymentTerms: 'net_30',
    status: 'active',
    notes: '',
    products: ['prod1', 'prod2'],
    image: defaultImg
  },
  { 
    id: 'sup2', 
    name: 'Fashion Hub', 
    contactPerson: 'Jane Smith', 
    email: 'jane@fashionhub.com', 
    phone: '123-456-7891', 
    address: '456 Fashion Ave, New York, NY',
    code: 'FH001',
    city: 'New York',
    state: 'NY',
    country: 'US',
    postalCode: '10001',
    website: 'https://fashionhub.com',
    taxId: '23-4567890',
    paymentTerms: 'net_30',
    status: 'active',
    notes: '',
    products: ['prod3', 'prod4'],
    image: tshirtImg
  },
  { 
    id: 'sup3', 
    name: 'Food Distributors', 
    contactPerson: 'Bob Johnson', 
    email: 'bob@fooddist.com', 
    phone: '123-456-7892', 
    address: '789 Food Rd, Chicago, IL',
    code: 'FD001',
    city: 'Chicago',
    state: 'IL',
    country: 'US',
    postalCode: '60601',
    website: 'https://fooddist.com',
    taxId: '34-5678901',
    paymentTerms: 'net_45',
    status: 'active',
    notes: '',
    products: ['prod5'],
    image: coffeeImg
  }
];

// ============== WAREHOUSES ==============
export const dummyWarehouses = [
  { 
    id: 'wh1', 
    name: 'Main Warehouse', 
    location: 'New York, NY', 
    capacity: 10000, 
    currentStock: 7500, 
    manager: 'John Smith', 
    code: 'WH001',
    city: 'New York',
    state: 'NY',
    country: 'US',
    postalCode: '10001',
    address: '123 Warehouse Blvd',
    phone: '123-456-7890',
    email: 'warehouse@main.com',
    type: 'main',
    securityLevel: 'standard',
    operatingHours: '24/7',
    area: 5000,
    status: 'active',
    notes: '',
    image: defaultImg
  },
  { 
    id: 'wh2', 
    name: 'West Coast Hub', 
    location: 'Los Angeles, CA', 
    capacity: 8000, 
    currentStock: 4500, 
    manager: 'Sarah Johnson', 
    code: 'WH002',
    city: 'Los Angeles',
    state: 'CA',
    country: 'US',
    postalCode: '90001',
    address: '456 Logistics Ave',
    phone: '123-456-7891',
    email: 'warehouse@westcoast.com',
    type: 'regional',
    securityLevel: 'high',
    operatingHours: '6AM-10PM',
    area: 4000,
    status: 'active',
    notes: '',
    image: defaultImg
  },
  { 
    id: 'wh3', 
    name: 'Central Facility', 
    location: 'Chicago, IL', 
    capacity: 6000, 
    currentStock: 3200, 
    manager: 'Mike Wilson', 
    code: 'WH003',
    city: 'Chicago',
    state: 'IL',
    country: 'US',
    postalCode: '60601',
    address: '789 Distribution Dr',
    phone: '123-456-7892',
    email: 'warehouse@central.com',
    type: 'distribution',
    securityLevel: 'standard',
    operatingHours: '8AM-8PM',
    area: 3000,
    status: 'inactive',
    notes: '',
    image: defaultImg
  }
];

// ============== STORES ==============
export const dummyStores = [
  { 
    id: 'store1', 
    name: 'Downtown Store', 
    location: 'Downtown', 
    address: '123 Main St, Downtown',
    manager: 'Alice Brown', 
    phone: '123-456-7893', 
    email: 'downtown@store.com',
    code: 'ST001',
    city: 'New York',
    state: 'NY',
    country: 'US',
    postalCode: '10001',
    type: 'retail',
    openingDate: '2023-01-15',
    operatingHours: '9:00 AM - 9:00 PM',
    area: 1500,
    capacity: 5000,
    status: 'active',
    notes: '',
    image: defaultImg
  },
  { 
    id: 'store2', 
    name: 'Mall Location', 
    location: 'Shopping Center', 
    address: '456 Mall Rd, Shopping Center',
    manager: 'Charlie Davis', 
    phone: '123-456-7894', 
    email: 'mall@store.com',
    code: 'ST002',
    city: 'Los Angeles',
    state: 'CA',
    country: 'US',
    postalCode: '90001',
    type: 'retail',
    openingDate: '2023-03-20',
    operatingHours: '10:00 AM - 10:00 PM',
    area: 1200,
    capacity: 4000,
    status: 'active',
    notes: '',
    image: defaultImg
  },
  { 
    id: 'store3', 
    name: 'Airport Shop', 
    location: 'Airport', 
    address: '789 Airport Dr, Terminal B',
    manager: 'Eva Green', 
    phone: '123-456-7895', 
    email: 'airport@store.com',
    code: 'ST003',
    city: 'Chicago',
    state: 'IL',
    country: 'US',
    postalCode: '60601',
    type: 'outlet',
    openingDate: '2023-06-10',
    operatingHours: '6:00 AM - 11:00 PM',
    area: 800,
    capacity: 2000,
    status: 'inactive',
    notes: '',
    image: defaultImg
  }
];

// ============== CUSTOMERS ==============
export const dummyCustomers = [
  { 
    id: 'cust1', 
    name: 'John Customer', 
    email: 'john@email.com', 
    phone: '123-456-7899', 
    address: '123 Home St',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'US',
    customerType: 'individual',
    totalPurchases: 5,
    totalSpent: 2499.95,
    status: 'active',
    createdAt: '2024-01-15',
    image: defaultImg
  },
  { 
    id: 'cust2', 
    name: 'Jane Buyer', 
    email: 'jane@email.com', 
    phone: '123-456-7800', 
    address: '456 Home Ave',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90001',
    country: 'US',
    customerType: 'individual',
    totalPurchases: 3,
    totalSpent: 1599.99,
    status: 'active',
    createdAt: '2024-02-01',
    image: defaultImg
  },
  { 
    id: 'cust3', 
    name: 'Bob Shopper', 
    email: 'bob@email.com', 
    phone: '123-456-7801', 
    address: '789 Home Rd',
    city: 'Chicago',
    state: 'IL',
    zipCode: '60601',
    country: 'US',
    customerType: 'business',
    totalPurchases: 8,
    totalSpent: 5899.92,
    status: 'active',
    createdAt: '2023-12-10',
    image: defaultImg
  }
];

// ... (rest of your dummy data remains the same - PURCHASES, STORE INVENTORY, SALES, AGENTS, DISTRIBUTIONS, REQUESTS, DASHBOARD STATS, DUMMY DATA SERVICE)

// ============== PURCHASES ==============
export const dummyPurchases = [
  { 
    id: 'pur1', 
    poNumber: 'PO-2025-001',
    purchaseDate: '2025-02-01', 
    supplier: dummySuppliers[0],
    supplierId: 'sup1',
    supplierName: 'TechSupply Co.',
    warehouse: dummyWarehouses[0],
    warehouseId: 'wh1',
    warehouseName: 'Main Warehouse',
    items: [
      { productId: 'prod1', productName: 'Smartphone X', quantity: 50, unitPrice: 499.99, total: 24999.50 },
      { productId: 'prod2', productName: 'Laptop Pro', quantity: 25, unitPrice: 1099.99, total: 27499.75 }
    ],
    totalAmount: 52499.25,
    status: 'completed',
    paymentStatus: 'paid',
    paymentTerms: 'net_30',
    shippingMethod: 'standard',
    currency: 'USD',
    notes: ''
  },
  { 
    id: 'pur2', 
    poNumber: 'PO-2025-002',
    purchaseDate: '2025-02-05', 
    supplier: dummySuppliers[1],
    supplierId: 'sup2',
    supplierName: 'Fashion Hub',
    warehouse: dummyWarehouses[1],
    warehouseId: 'wh2',
    warehouseName: 'West Coast Hub',
    items: [
      { productId: 'prod3', productName: 'T-Shirt', quantity: 200, unitPrice: 12.99, total: 2598.00 },
      { productId: 'prod4', productName: 'Jeans', quantity: 150, unitPrice: 35.99, total: 5398.50 }
    ],
    totalAmount: 7996.50,
    status: 'pending',
    paymentStatus: 'unpaid',
    paymentTerms: 'net_30',
    shippingMethod: 'standard',
    currency: 'USD',
    notes: ''
  },
  { 
    id: 'pur3', 
    poNumber: 'PO-2025-003',
    purchaseDate: '2025-02-10', 
    supplier: dummySuppliers[0],
    supplierId: 'sup1',
    supplierName: 'TechSupply Co.',
    warehouse: dummyWarehouses[0],
    warehouseId: 'wh1',
    warehouseName: 'Main Warehouse',
    items: [
      { productId: 'prod1', productName: 'Smartphone X', quantity: 30, unitPrice: 499.99, total: 14999.70 }
    ],
    totalAmount: 14999.70,
    status: 'shipped',
    paymentStatus: 'partial',
    paymentTerms: 'net_60',
    shippingMethod: 'express',
    currency: 'USD',
    notes: ''
  }
];

// ============== STORE INVENTORY ==============
export const dummyStoreInventory = [
  { 
    id: 'inv1', 
    store: dummyStores[0],
    storeId: 'store1',
    storeName: 'Downtown Store',
    product: dummyProducts[0],
    productId: 'prod1',
    productName: 'Smartphone X', 
    quantity: 15, 
    reorderLevel: 10,
    minStock: 10,
    maxStock: 50,
    location: 'Aisle 1, Rack A',
    status: 'normal',
    notes: ''
  },
  { 
    id: 'inv2', 
    store: dummyStores[0],
    storeId: 'store1',
    storeName: 'Downtown Store',
    product: dummyProducts[2],
    productId: 'prod3',
    productName: 'T-Shirt', 
    quantity: 5, 
    reorderLevel: 10,
    minStock: 10,
    maxStock: 100,
    location: 'Aisle 2, Rack B',
    status: 'low',
    notes: 'Reorder soon'
  },
  { 
    id: 'inv3', 
    store: dummyStores[1],
    storeId: 'store2',
    storeName: 'Mall Location',
    product: dummyProducts[1],
    productId: 'prod2',
    productName: 'Laptop Pro', 
    quantity: 8, 
    reorderLevel: 5,
    minStock: 5,
    maxStock: 20,
    location: 'Aisle 3, Rack C',
    status: 'normal',
    notes: ''
  }
];

// ============== SALES ==============
export const dummySales = [
  { 
    id: 'sal1', 
    saleNumber: 'SALE-2025-001',
    saleDate: '2025-02-10', 
    store: dummyStores[0],
    storeId: 'store1',
    storeName: 'Downtown Store',
    product: dummyProducts[0],
    productId: 'prod1',
    productName: 'Smartphone X', 
    quantity: 2, 
    unitPrice: 599.99,
    totalAmount: 1199.98, 
    customer: dummyCustomers[0],
    customerId: 'cust1',
    customerName: 'John Customer',
    status: 'completed',
    paymentStatus: 'paid',
    paymentMethod: 'credit_card',
    notes: ''
  },
  { 
    id: 'sal2', 
    saleNumber: 'SALE-2025-002',
    saleDate: '2025-02-10', 
    store: dummyStores[0],
    storeId: 'store1',
    storeName: 'Downtown Store',
    product: dummyProducts[2],
    productId: 'prod3',
    productName: 'T-Shirt', 
    quantity: 5, 
    unitPrice: 19.99,
    totalAmount: 99.95, 
    customer: dummyCustomers[1],
    customerId: 'cust2',
    customerName: 'Jane Buyer',
    status: 'completed',
    paymentStatus: 'paid',
    paymentMethod: 'cash',
    notes: ''
  },
  { 
    id: 'sal3', 
    saleNumber: 'SALE-2025-003',
    saleDate: '2025-02-09', 
    store: dummyStores[1],
    storeId: 'store2',
    storeName: 'Mall Location',
    product: dummyProducts[1],
    productId: 'prod2',
    productName: 'Laptop Pro', 
    quantity: 1, 
    unitPrice: 1299.99,
    totalAmount: 1299.99, 
    customer: dummyCustomers[2],
    customerId: 'cust3',
    customerName: 'Bob Shopper',
    status: 'pending',
    paymentStatus: 'pending',
    paymentMethod: 'bank_transfer',
    notes: 'Awaiting payment confirmation'
  }
];

// ============== AGENTS ==============
export const dummyAgents = [
  { 
    id: 'agent1', 
    name: 'Robert Wilson', 
    code: 'AG-001',
    email: 'robert@agent.com', 
    phone: '123-456-7896',
    address: '123 Agent St',
    city: 'New York',
    state: 'NY',
    country: 'US',
    postalCode: '10001',
    territory: 'Downtown', 
    commission: 5,
    commissionRate: 5,
    targetAmount: 50000,
    totalSales: 25000,
    commissionEarned: 1250,
    type: 'sales',
    joinDate: '2024-01-15',
    status: 'active',
    notes: '',
    image: defaultImg
  },
  { 
    id: 'agent2', 
    name: 'Lisa Anderson', 
    code: 'AG-002',
    email: 'lisa@agent.com', 
    phone: '123-456-7897',
    address: '456 Agent Ave',
    city: 'Los Angeles',
    state: 'CA',
    country: 'US',
    postalCode: '90001',
    territory: 'Uptown', 
    commission: 5,
    commissionRate: 5,
    targetAmount: 45000,
    totalSales: 32000,
    commissionEarned: 1600,
    type: 'sales',
    joinDate: '2024-02-01',
    status: 'active',
    notes: '',
    image: defaultImg
  },
  { 
    id: 'agent3', 
    name: 'Tom Martinez', 
    code: 'AG-003',
    email: 'tom@agent.com', 
    phone: '123-456-7898',
    address: '789 Agent Rd',
    city: 'Chicago',
    state: 'IL',
    country: 'US',
    postalCode: '60601',
    territory: 'Suburbs', 
    commission: 4.5,
    commissionRate: 4.5,
    targetAmount: 40000,
    totalSales: 15000,
    commissionEarned: 675,
    type: 'distributor',
    joinDate: '2024-01-20',
    status: 'inactive',
    notes: 'On leave',
    image: defaultImg
  }
];

// ============== DISTRIBUTIONS ==============
export const dummyDistributions = [
  { 
    id: 'dis1', 
    doNumber: 'DO-2025-001',
    distributionDate: '2025-02-10', 
    warehouse: dummyWarehouses[0],
    warehouseId: 'wh1',
    warehouseName: 'Main Warehouse',
    store: dummyStores[0],
    storeId: 'store1',
    storeName: 'Downtown Store',
    items: [
      { productId: 'prod1', productName: 'Smartphone X', quantity: 20, unitPrice: 599.99, batchNumber: 'B001', expiryDate: '2026-01-01' }
    ],
    status: 'shipped',
    shippingMethod: 'standard',
    driverName: 'Mike Driver',
    driverPhone: '123-456-7000',
    vehicleNumber: 'VH-001',
    notes: 'Handle with care'
  },
  { 
    id: 'dis2', 
    doNumber: 'DO-2025-002',
    distributionDate: '2025-02-09', 
    warehouse: dummyWarehouses[0],
    warehouseId: 'wh1',
    warehouseName: 'Main Warehouse',
    store: dummyStores[1],
    storeId: 'store2',
    storeName: 'Mall Location',
    items: [
      { productId: 'prod2', productName: 'Laptop Pro', quantity: 10, unitPrice: 1299.99, batchNumber: 'B002', expiryDate: '2026-02-01' }
    ],
    status: 'delivered',
    shippingMethod: 'express',
    driverName: 'Sarah Driver',
    driverPhone: '123-456-7001',
    vehicleNumber: 'VH-002',
    notes: 'Call before delivery'
  },
  { 
    id: 'dis3', 
    doNumber: 'DO-2025-003',
    distributionDate: '2025-02-08', 
    warehouse: dummyWarehouses[1],
    warehouseId: 'wh2',
    warehouseName: 'West Coast Hub',
    store: dummyStores[0],
    storeId: 'store1',
    storeName: 'Downtown Store',
    items: [
      { productId: 'prod3', productName: 'T-Shirt', quantity: 50, unitPrice: 19.99, batchNumber: 'B003', expiryDate: '2026-03-01' }
    ],
    status: 'pending',
    shippingMethod: 'standard',
    driverName: 'Tom Driver',
    driverPhone: '123-456-7002',
    vehicleNumber: 'VH-003',
    notes: 'Fragile items'
  }
];

// ============== REQUESTS ==============
export const dummyRequests = [
  { 
    id: 'req1', 
    requestNumber: 'REQ-2025-001',
    requestDate: '2025-02-10', 
    store: dummyStores[0],
    storeId: 'store1',
    storeName: 'Downtown Store',
    type: 'stock', 
    productId: 'prod1',
    productName: 'Smartphone X',
    item: 'Smartphone X', 
    quantity: 20, 
    status: 'pending',
    priority: 'high',
    urgency: 'high',
    isSeen: false,
    notes: 'Urgent restock needed',
    requesterName: 'Alice Brown',
    requesterRole: 'store_staff'
  },
  { 
    id: 'req2', 
    requestNumber: 'REQ-2025-002',
    requestDate: '2025-02-09', 
    store: dummyStores[1],
    storeId: 'store2',
    storeName: 'Mall Location',
    type: 'maintenance', 
    description: 'AC repair needed',
    item: 'AC repair',
    status: 'approved',
    priority: 'medium',
    urgency: 'medium',
    isSeen: true,
    notes: 'AC unit not cooling',
    requesterName: 'Charlie Davis',
    requesterRole: 'store_staff'
  },
  { 
    id: 'req3', 
    requestNumber: 'REQ-2025-003',
    requestDate: '2025-02-08', 
    store: dummyStores[0],
    storeId: 'store1',
    storeName: 'Downtown Store',
    type: 'stock', 
    productId: 'prod3',
    productName: 'T-Shirt',
    item: 'T-Shirt', 
    quantity: 50, 
    status: 'completed',
    priority: 'normal',
    urgency: 'normal',
    isSeen: true,
    notes: 'Regular restock',
    requesterName: 'Alice Brown',
    requesterRole: 'store_staff'
  }
];

// ============== DASHBOARD STATS ==============
export const dashboardStats = {
  totalProducts: 156,
  totalCategories: 12,
  totalStores: 8,
  totalSuppliers: 15,
  monthlySales: 45600,
  monthlyPurchases: 32400,
  lowStock: 23,
  pendingOrders: 15,
  totalCustomers: 245,
  totalAgents: 18,
  totalWarehouses: 4,
  todaySales: 3240,
  todayOrders: 18
};

// ============== HELPER FUNCTIONS ==============
export const dummyDataService = {
  // Users
  getUsers: () => [...dummyUsers],
  
  // Categories
  getCategories: () => [...dummyCategories],
  getCategoryById: (id) => dummyCategories.find(c => c.id === id),
  createCategory: (data) => {
    const newCategory = {
      id: `cat${Date.now()}`,
      ...data,
      productCount: 0,
      products: []
    };
    dummyCategories.push(newCategory);
    return newCategory;
  },
  updateCategory: (id, data) => {
    const index = dummyCategories.findIndex(c => c.id === id);
    if (index !== -1) {
      dummyCategories[index] = { ...dummyCategories[index], ...data };
      return dummyCategories[index];
    }
    return null;
  },
  deleteCategory: (id) => {
    const index = dummyCategories.findIndex(c => c.id === id);
    if (index !== -1) {
      dummyCategories.splice(index, 1);
      return true;
    }
    return false;
  },
  searchCategories: (term) => {
    return dummyCategories.filter(c => 
      c.name.toLowerCase().includes(term.toLowerCase()) ||
      c.description?.toLowerCase().includes(term.toLowerCase())
    );
  },

  // Products
  getProducts: () => [...dummyProducts],
  getProductById: (id) => dummyProducts.find(p => p.id === id),
  createProduct: (data) => {
    const newProduct = {
      id: `prod${Date.now()}`,
      ...data,
      sku: data.sku || `SKU-${Date.now()}`
    };
    dummyProducts.push(newProduct);
    return newProduct;
  },
  updateProduct: (id, data) => {
    const index = dummyProducts.findIndex(p => p.id === id);
    if (index !== -1) {
      dummyProducts[index] = { ...dummyProducts[index], ...data };
      return dummyProducts[index];
    }
    return null;
  },
  deleteProduct: (id) => {
    const index = dummyProducts.findIndex(p => p.id === id);
    if (index !== -1) {
      dummyProducts.splice(index, 1);
      return true;
    }
    return false;
  },
  searchProducts: (term) => {
    return dummyProducts.filter(p => 
      p.name.toLowerCase().includes(term.toLowerCase()) ||
      p.sku?.toLowerCase().includes(term.toLowerCase())
    );
  },

  // Suppliers
  getSuppliers: () => [...dummySuppliers],
  getSupplierById: (id) => dummySuppliers.find(s => s.id === id),
  createSupplier: (data) => {
    const newSupplier = {
      id: `sup${Date.now()}`,
      code: `SUP-${String(dummySuppliers.length + 1).padStart(3, '0')}`,
      status: 'active',
      ...data
    };
    dummySuppliers.push(newSupplier);
    return newSupplier;
  },
  updateSupplier: (id, data) => {
    const index = dummySuppliers.findIndex(s => s.id === id);
    if (index !== -1) {
      dummySuppliers[index] = { ...dummySuppliers[index], ...data };
      return dummySuppliers[index];
    }
    return null;
  },
  deleteSupplier: (id) => {
    const index = dummySuppliers.findIndex(s => s.id === id);
    if (index !== -1) {
      dummySuppliers.splice(index, 1);
      return true;
    }
    return false;
  },

  // Warehouses
  getWarehouses: () => [...dummyWarehouses],
  getWarehouseById: (id) => dummyWarehouses.find(w => w.id === id),
  createWarehouse: (data) => {
    const newWarehouse = {
      id: `wh${Date.now()}`,
      code: `WH-${String(dummyWarehouses.length + 1).padStart(3, '0')}`,
      status: 'active',
      currentStock: 0,
      ...data
    };
    dummyWarehouses.push(newWarehouse);
    return newWarehouse;
  },
  updateWarehouse: (id, data) => {
    const index = dummyWarehouses.findIndex(w => w.id === id);
    if (index !== -1) {
      dummyWarehouses[index] = { ...dummyWarehouses[index], ...data };
      return dummyWarehouses[index];
    }
    return null;
  },
  deleteWarehouse: (id) => {
    const index = dummyWarehouses.findIndex(w => w.id === id);
    if (index !== -1) {
      dummyWarehouses.splice(index, 1);
      return true;
    }
    return false;
  },

  // Stores
  getStores: () => [...dummyStores],
  getStoreById: (id) => dummyStores.find(s => s.id === id),
  createStore: (data) => {
    const newStore = {
      id: `store${Date.now()}`,
      code: `ST-${String(dummyStores.length + 1).padStart(3, '0')}`,
      status: 'active',
      ...data
    };
    dummyStores.push(newStore);
    return newStore;
  },
  updateStore: (id, data) => {
    const index = dummyStores.findIndex(s => s.id === id);
    if (index !== -1) {
      dummyStores[index] = { ...dummyStores[index], ...data };
      return dummyStores[index];
    }
    return null;
  },
  deleteStore: (id) => {
    const index = dummyStores.findIndex(s => s.id === id);
    if (index !== -1) {
      dummyStores.splice(index, 1);
      return true;
    }
    return false;
  },

  // Customers
  getCustomers: () => [...dummyCustomers],
  getCustomerById: (id) => dummyCustomers.find(c => c.id === id),
  createCustomer: (data) => {
    const newCustomer = {
      id: `cust${Date.now()}`,
      customerType: 'individual',
      status: 'active',
      totalPurchases: 0,
      totalSpent: 0,
      createdAt: new Date().toISOString().split('T')[0],
      ...data
    };
    dummyCustomers.push(newCustomer);
    return newCustomer;
  },
  updateCustomer: (id, data) => {
    const index = dummyCustomers.findIndex(c => c.id === id);
    if (index !== -1) {
      dummyCustomers[index] = { ...dummyCustomers[index], ...data };
      return dummyCustomers[index];
    }
    return null;
  },
  deleteCustomer: (id) => {
    const index = dummyCustomers.findIndex(c => c.id === id);
    if (index !== -1) {
      dummyCustomers.splice(index, 1);
      return true;
    }
    return false;
  },
  searchCustomers: (term) => {
    return dummyCustomers.filter(c => 
      c.name?.toLowerCase().includes(term.toLowerCase()) ||
      c.email?.toLowerCase().includes(term.toLowerCase()) ||
      c.phone?.includes(term)
    );
  },

  // Purchases
  getPurchases: () => [...dummyPurchases],
  getPurchaseById: (id) => dummyPurchases.find(p => p.id === id),
  createPurchase: (data) => {
    const newPurchase = {
      id: `pur${Date.now()}`,
      poNumber: `PO-${new Date().getFullYear()}-${String(dummyPurchases.length + 1).padStart(3, '0')}`,
      ...data,
      purchaseDate: data.purchaseDate || new Date().toISOString().split('T')[0],
      status: data.status || 'pending',
      paymentStatus: data.paymentStatus || 'unpaid',
    };
    dummyPurchases.push(newPurchase);
    return newPurchase;
  },
  updatePurchase: (id, data) => {
    const index = dummyPurchases.findIndex(p => p.id === id);
    if (index !== -1) {
      dummyPurchases[index] = { ...dummyPurchases[index], ...data };
      return dummyPurchases[index];
    }
    return null;
  },
  searchPurchases: (term) => {
    return dummyPurchases.filter(p => 
      p.poNumber?.toLowerCase().includes(term.toLowerCase()) ||
      p.supplierName?.toLowerCase().includes(term.toLowerCase())
    );
  },

  // Store Inventory
  getStoreInventory: () => [...dummyStoreInventory],
  getStoreInventoryById: (id) => dummyStoreInventory.find(i => i.id === id),
  createStoreInventory: (data) => {
    const newInventory = {
      id: `inv${Date.now()}`,
      ...data,
      status: parseInt(data.quantity) <= parseInt(data.reorderLevel) ? 'low' : 'normal'
    };
    dummyStoreInventory.push(newInventory);
    return newInventory;
  },
  updateStoreInventory: (id, data) => {
    const index = dummyStoreInventory.findIndex(i => i.id === id);
    if (index !== -1) {
      dummyStoreInventory[index] = { 
        ...dummyStoreInventory[index], 
        ...data,
        status: parseInt(data.quantity) <= parseInt(data.reorderLevel) ? 'low' : 'normal'
      };
      return dummyStoreInventory[index];
    }
    return null;
  },
  deleteStoreInventory: (id) => {
    const index = dummyStoreInventory.findIndex(i => i.id === id);
    if (index !== -1) {
      dummyStoreInventory.splice(index, 1);
      return true;
    }
    return false;
  },

  // Sales
  getSales: () => [...dummySales],
  getSaleById: (id) => dummySales.find(s => s.id === id),
  createSale: (data) => {
    const newSale = {
      id: `sal${Date.now()}`,
      saleNumber: `SALE-${new Date().getFullYear()}-${String(dummySales.length + 1).padStart(3, '0')}`,
      ...data,
      saleDate: data.saleDate || new Date().toISOString().split('T')[0],
      status: data.status || 'completed',
      paymentStatus: data.paymentStatus || 'paid',
    };
    dummySales.push(newSale);
    return newSale;
  },
  updateSale: (id, data) => {
    const index = dummySales.findIndex(s => s.id === id);
    if (index !== -1) {
      dummySales[index] = { ...dummySales[index], ...data };
      return dummySales[index];
    }
    return null;
  },

  // Agents
  getAgents: () => [...dummyAgents],
  getAgentById: (id) => dummyAgents.find(a => a.id === id),
  createAgent: (data) => {
    const newAgent = {
      id: `agent${Date.now()}`,
      code: `AG-${String(dummyAgents.length + 1).padStart(3, '0')}`,
      status: 'active',
      ...data
    };
    dummyAgents.push(newAgent);
    return newAgent;
  },
  updateAgent: (id, data) => {
    const index = dummyAgents.findIndex(a => a.id === id);
    if (index !== -1) {
      dummyAgents[index] = { ...dummyAgents[index], ...data };
      return dummyAgents[index];
    }
    return null;
  },
  deleteAgent: (id) => {
    const index = dummyAgents.findIndex(a => a.id === id);
    if (index !== -1) {
      dummyAgents.splice(index, 1);
      return true;
    }
    return null;
  },
  searchAgents: (term) => {
    return dummyAgents.filter(a => 
      a.name?.toLowerCase().includes(term.toLowerCase()) ||
      a.email?.toLowerCase().includes(term.toLowerCase()) ||
      a.phone?.includes(term) ||
      a.territory?.toLowerCase().includes(term.toLowerCase())
    );
  },

  // Distributions
  getDistributions: () => [...dummyDistributions],
  getDistributionById: (id) => dummyDistributions.find(d => d.id === id),
  createDistribution: (data) => {
    const newDistribution = {
      id: `dis${Date.now()}`,
      doNumber: `DO-${new Date().getFullYear()}-${String(dummyDistributions.length + 1).padStart(3, '0')}`,
      ...data,
      distributionDate: data.distributionDate || new Date().toISOString().split('T')[0],
      status: data.status || 'pending',
    };
    dummyDistributions.push(newDistribution);
    return newDistribution;
  },
  updateDistribution: (id, data) => {
    const index = dummyDistributions.findIndex(d => d.id === id);
    if (index !== -1) {
      dummyDistributions[index] = { ...dummyDistributions[index], ...data };
      return dummyDistributions[index];
    }
    return null;
  },
  searchDistributions: (term) => {
    return dummyDistributions.filter(d => 
      d.doNumber?.toLowerCase().includes(term.toLowerCase()) ||
      d.warehouseName?.toLowerCase().includes(term.toLowerCase()) ||
      d.storeName?.toLowerCase().includes(term.toLowerCase()) ||
      d.driverName?.toLowerCase().includes(term.toLowerCase())
    );
  },

  // Requests
  getRequests: () => [...dummyRequests],
  getRequestById: (id) => dummyRequests.find(r => r.id === id),
  createRequest: (data) => {
    const newRequest = {
      id: `req${Date.now()}`,
      requestNumber: `REQ-${new Date().getFullYear()}-${String(dummyRequests.length + 1).padStart(3, '0')}`,
      ...data,
      requestDate: data.requestDate || new Date().toISOString().split('T')[0],
      status: data.status || 'pending',
      isSeen: false,
    };
    dummyRequests.push(newRequest);
    return newRequest;
  },
  updateRequest: (id, data) => {
    const index = dummyRequests.findIndex(r => r.id === id);
    if (index !== -1) {
      dummyRequests[index] = { ...dummyRequests[index], ...data };
      return dummyRequests[index];
    }
    return null;
  },
  deleteRequest: (id) => {
    const index = dummyRequests.findIndex(r => r.id === id);
    if (index !== -1) {
      dummyRequests.splice(index, 1);
      return true;
    }
    return false;
  },
  searchRequests: (term) => {
    return dummyRequests.filter(r => 
      r.requestNumber?.toLowerCase().includes(term.toLowerCase()) ||
      r.productName?.toLowerCase().includes(term.toLowerCase()) ||
      r.storeName?.toLowerCase().includes(term.toLowerCase()) ||
      r.requesterName?.toLowerCase().includes(term.toLowerCase())
    );
  },
  markAsSeen: (id) => {
    const index = dummyRequests.findIndex(r => r.id === id);
    if (index !== -1) {
      dummyRequests[index].isSeen = true;
      return dummyRequests[index];
    }
    return null;
  },

  // Dashboard Stats
  getDashboardStats: () => {
    const today = new Date().toISOString().split('T')[0];
    const thisMonth = new Date().getMonth();
    const thisYear = new Date().getFullYear();
    
    return {
      totalProducts: dummyProducts.length,
      totalCategories: dummyCategories.filter(c => c.status === 'active').length,
      totalStores: dummyStores.filter(s => s.status === 'active').length,
      totalSuppliers: dummySuppliers.filter(s => s.status === 'active').length,
      totalWarehouses: dummyWarehouses.filter(w => w.status === 'active').length,
      totalCustomers: dummyCustomers.length,
      totalAgents: dummyAgents.filter(a => a.status === 'active').length,
      totalSales: dummySales.length,
      totalPurchases: dummyPurchases.length,
      totalRequests: dummyRequests.length,
      monthlySales: dummySales
        .filter(s => {
          const date = new Date(s.saleDate);
          return date.getMonth() === thisMonth && date.getFullYear() === thisYear;
        })
        .reduce((sum, s) => sum + (s.totalAmount || 0), 0),
      monthlyPurchases: dummyPurchases
        .filter(p => {
          const date = new Date(p.purchaseDate);
          return date.getMonth() === thisMonth && date.getFullYear() === thisYear;
        })
        .reduce((sum, p) => sum + (p.totalAmount || 0), 0),
      lowStock: dummyStoreInventory.filter(i => {
        const quantity = i.quantity || 0;
        const reorderLevel = i.reorderLevel || i.minStock || 0;
        return quantity <= reorderLevel;
      }).length,
      pendingOrders: dummyPurchases.filter(p => p.status === 'pending' || p.status === 'shipped').length,
      todaySales: dummySales.filter(s => s.saleDate === today).length,
      todayOrders: dummyPurchases.filter(p => p.purchaseDate === today).length,
    };
  }
};