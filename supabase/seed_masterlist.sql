-- ============================================================
-- BWFurn Inc - Masterlist Seed (28 Items)
-- Run this in Supabase Project -> SQL Editor
-- ============================================================

ALTER TABLE products ADD COLUMN IF NOT EXISTS size_spec TEXT DEFAULT '';
ALTER TABLE products ADD COLUMN IF NOT EXISTS item_type TEXT DEFAULT '';
ALTER TABLE products ALTER COLUMN stock TYPE NUMERIC(12, 2);

-- Remove previous demo masterlist items (P001-P320) if present
DELETE FROM products WHERE code ~ '^P[0-9]{3}$';

INSERT INTO products (code, name, category, size_spec, price, item_type, supplier_name, stock, reorder_level, annual_sales) VALUES
('A00065', 'ASHWOOD', 'Solid lumber', '', 179.20, 'Solid lumber', 'BWFurn Inc', 0.33, 5, 0),
('3592', 'GEMELINA KD', 'Solid lumber', '', 84.00, 'Solid lumber', 'BWFurn Inc', 0, 5, 0),
('32002', 'MAHOGANY', 'Solid lumber', '', 80.96, 'Solid lumber', 'BWFurn Inc', 33, 5, 146),
('9166W', 'PINE WOOD', 'Solid lumber', '', 42.01, 'Solid lumber', 'BWFurn Inc', 0, 5, 23),
('A00054', 'SOLID WHITE OAK WOOD T&G KGD 2X8X5', 'Solid lumber', '2X8X5', 7000.00, 'Solid lumber', 'BWFurn Inc', 0, 5, 0),
('A00053', 'SOLID WHITE OAK WOOD T&G KGD 2X8X6', 'Solid lumber', '2X8X6', 7000.00, 'Solid lumber', 'BWFurn Inc', 0, 5, 0),
('3280', 'TANGUILE', 'Solid lumber', '', 110.07, 'Solid lumber', 'BWFurn Inc', 0, 5, 48),
('1433', 'TEAK WOOD', 'Solid lumber', '', 350.00, 'Solid lumber', 'BWFurn Inc', 0, 5, 0),
('1185B', 'UTILITY 2 X 4', 'Solid lumber', '2 X 4', 23.00, 'Solid lumber', 'BWFurn Inc', 0, 5, 0),
('A00020', 'WALNUT', 'Solid lumber', '', 649.06, 'Solid lumber', 'BWFurn Inc', 0.34, 5, 0),
('378', 'CHIPBOARD #30', 'Panel (plywood / board)', '#30', 70.00, 'Panel (plywood / board)', 'BWFurn Inc', 0, 5, 0),
('1185', 'LAWANIT 3/16', 'Panel (plywood / board)', '3/16', 300.00, 'Panel (plywood / board)', 'BWFurn Inc', 0, 5, 0),
('A00036', 'MELAMINE MARINE PLYWOOD 18MM ACACIA', 'Panel (plywood / board)', '18MM', 2300.00, 'Panel (plywood / board)', 'BWFurn Inc', 0, 5, 0),
('A00038', 'MELAMINE MARINE PLYWOOD 18MM NUDE WHITE', 'Panel (plywood / board)', '18MM', 980.00, 'Panel (plywood / board)', 'BWFurn Inc', 0, 5, 1),
('A00159', 'MELAMINE MARINE PLYWOOD 18MM WARM WHITE', 'Panel (plywood / board)', '18MM', 1950.00, 'Panel (plywood / board)', 'BWFurn Inc', 0, 5, 2),
('EO0018', 'PLYBOARD 18MM 3/4 X 4 X 8', 'Panel (plywood / board)', '18MM 3/4 X 4 X 8', 940.00, 'Panel (plywood / board)', 'BWFurn Inc', 0, 5, 0),
('6677', 'PLYWOOD 12 MM 1/2 X 4 X 8', 'Panel (plywood / board)', '12 MM 1/2 X 4 X 8', 1040.00, 'Panel (plywood / board)', 'BWFurn Inc', 0, 5, 0),
('50089', 'PLYWOOD 18MM 3/4 X 4 X 8', 'Panel (plywood / board)', '18MM 3/4 X 4 X 8', 1270.00, 'Panel (plywood / board)', 'BWFurn Inc', 0, 5, 0),
('674', 'PLYWOOD 18MM 3/4 X 4 X 8 UNIWOOD (NEW)', 'Panel (plywood / board)', '18MM 3/4 X 4 X 8', 1270.00, 'Panel (plywood / board)', 'BWFurn Inc', 0, 5, 0),
('60031', 'PLYWOOD 2.5MM 1/8 X 4 X 8', 'Panel (plywood / board)', '2.5MM 1/8 X 4 X 8', 270.00, 'Panel (plywood / board)', 'BWFurn Inc', 3, 5, 0),
('3519A', 'PLYWOOD 3/4', 'Panel (plywood / board)', '3/4', 0.00, 'Panel (plywood / board)', 'BWFurn Inc', -1, 5, 0),
('3518E', 'PLYWOOD 5MM 1/4 X 4 X 8 ORD.', 'Panel (plywood / board)', '5MM 1/4 X 4 X 8', 440.00, 'Panel (plywood / board)', 'BWFurn Inc', 0, 5, 0),
('3523', 'PLYWOOD 9MM 3/8', 'Panel (plywood / board)', '9MM 3/8', 710.00, 'Panel (plywood / board)', 'BWFurn Inc', 0, 5, 14),
('A00039', 'PLYWOOD MARINE UNIWOOD 12MM 1/2 X 4 X 8', 'Panel (plywood / board)', '12MM 1/2 X 4 X 8', 1130.00, 'Panel (plywood / board)', 'BWFurn Inc', 0, 5, 0),
('6025', 'PLYWOOD MARINE UNIWOOD 18MM 3/4 X 4 X 8', 'Panel (plywood / board)', '18MM 3/4 X 4 X 8', 1300.00, 'Panel (plywood / board)', 'BWFurn Inc', 0, 5, 1),
('9580B', 'PLYWOOD MARINE UNIWOOD 5MM 1/4 X 4 X 8', 'Panel (plywood / board)', '5MM 1/4 X 4 X 8', 540.00, 'Panel (plywood / board)', 'BWFurn Inc', 0, 5, 0),
('420L', 'DOWEL', 'To confirm', '', 1.50, 'To confirm', 'BWFurn Inc', 100, 5, 200),
('A00023', 'HALF ROUND 1 X 1 X 8', 'To confirm', '1 X 1 X 8', 65.00, 'To confirm', 'BWFurn Inc', 0, 5, 0)
ON CONFLICT (code) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  size_spec = EXCLUDED.size_spec,
  price = EXCLUDED.price,
  item_type = EXCLUDED.item_type,
  supplier_name = EXCLUDED.supplier_name,
  stock = EXCLUDED.stock,
  annual_sales = EXCLUDED.annual_sales;
