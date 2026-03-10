#!/usr/bin/env python3

import requests
import sys
from datetime import datetime
import json

class GleniaBackendTester:
    def __init__(self, base_url="https://sisa-store.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_base = f"{self.base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.results = []

    def run_test(self, name, method, endpoint, expected_status, data=None, validate_response=None):
        """Run a single API test"""
        url = f"{self.api_base}/{endpoint}" if endpoint else f"{self.api_base}/"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            response_data = {}
            
            try:
                response_data = response.json() if response.text else {}
            except:
                response_data = {"raw_text": response.text}

            # Additional validation if provided
            if success and validate_response:
                try:
                    success = validate_response(response_data)
                except Exception as e:
                    success = False
                    print(f"   Validation failed: {str(e)}")

            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                if response_data:
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:300]}...")

            self.results.append({
                "name": name,
                "success": success,
                "status_code": response.status_code,
                "expected_status": expected_status,
                "endpoint": endpoint,
                "method": method
            })

            return success, response_data

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.results.append({
                "name": name,
                "success": False,
                "error": str(e),
                "endpoint": endpoint,
                "method": method
            })
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_get_categories(self):
        """Test getting categories"""
        def validate_categories(data):
            if not isinstance(data, list):
                raise ValueError("Response should be a list")
            if len(data) != 4:
                raise ValueError(f"Expected 4 categories, got {len(data)}")
            
            expected_categories = ['ropa', 'accesorios', 'bolsos', 'libros']
            actual_categories = [cat.get('slug') for cat in data]
            
            for expected in expected_categories:
                if expected not in actual_categories:
                    raise ValueError(f"Missing category: {expected}")
            
            # Check required fields
            for cat in data:
                required_fields = ['id', 'slug', 'name_es', 'name_en', 'image', 'description_es', 'description_en']
                for field in required_fields:
                    if field not in cat:
                        raise ValueError(f"Missing field {field} in category")
            
            return True

        return self.run_test("Get Categories", "GET", "categories", 200, validate_response=validate_categories)

    def test_get_category_by_slug(self):
        """Test getting category by slug"""
        def validate_category(data):
            if data.get('slug') != 'ropa':
                raise ValueError(f"Expected slug 'ropa', got {data.get('slug')}")
            return True

        return self.run_test("Get Category by Slug", "GET", "categories/ropa", 200, validate_response=validate_category)

    def test_get_invalid_category(self):
        """Test getting invalid category"""
        return self.run_test("Get Invalid Category", "GET", "categories/invalid", 404)

    def test_get_all_products(self):
        """Test getting all products"""
        def validate_products(data):
            if not isinstance(data, list):
                raise ValueError("Response should be a list")
            if len(data) != 14:
                raise ValueError(f"Expected 14 products, got {len(data)}")
            
            # Check required fields in first product
            if data:
                product = data[0]
                required_fields = ['id', 'slug', 'name_es', 'name_en', 'description_es', 'description_en', 'price', 'category', 'images']
                for field in required_fields:
                    if field not in product:
                        raise ValueError(f"Missing field {field} in product")
            
            return True

        return self.run_test("Get All Products", "GET", "products", 200, validate_response=validate_products)

    def test_get_products_by_category(self):
        """Test getting products filtered by category"""
        def validate_filtered_products(data):
            if not isinstance(data, list):
                raise ValueError("Response should be a list")
            
            # Should have products for ropa category
            ropa_count = sum(1 for p in data if p.get('category') == 'ropa')
            if ropa_count == 0:
                raise ValueError("No products found for 'ropa' category")
            
            # All products should be from ropa category
            for product in data:
                if product.get('category') != 'ropa':
                    raise ValueError(f"Found product from wrong category: {product.get('category')}")
            
            return True

        return self.run_test("Get Products by Category", "GET", "products?category=ropa", 200, validate_response=validate_filtered_products)

    def test_get_featured_products(self):
        """Test getting featured products"""
        def validate_featured_products(data):
            if not isinstance(data, list):
                raise ValueError("Response should be a list")
            
            # All products should have featured=True
            for product in data:
                if not product.get('featured', False):
                    raise ValueError(f"Non-featured product found: {product.get('slug')}")
            
            return True

        return self.run_test("Get Featured Products", "GET", "featured-products", 200, validate_response=validate_featured_products)

    def test_get_product_by_slug(self):
        """Test getting product by slug"""
        def validate_product(data):
            if data.get('slug') != 'camisa-fiesta-caribena':
                raise ValueError(f"Expected slug 'camisa-fiesta-caribena', got {data.get('slug')}")
            
            if data.get('price') != 65.00:
                raise ValueError(f"Expected price 65.00, got {data.get('price')}")
            
            return True

        return self.run_test("Get Product by Slug", "GET", "products/camisa-fiesta-caribena", 200, validate_response=validate_product)

    def test_get_invalid_product(self):
        """Test getting invalid product"""
        return self.run_test("Get Invalid Product", "GET", "products/invalid-slug", 404)

    def test_contact_form_submission(self):
        """Test contact form submission"""
        contact_data = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "email": "test@example.com",
            "phone": "+61123456789",
            "message": "Test message from automated testing",
            "products": ["camisa-fiesta-caribena"]
        }

        def validate_contact_response(data):
            if not data.get('id'):
                raise ValueError("Response should contain an ID")
            
            if data.get('name') != contact_data['name']:
                raise ValueError(f"Name mismatch: expected {contact_data['name']}, got {data.get('name')}")
            
            if data.get('email') != contact_data['email']:
                raise ValueError(f"Email mismatch: expected {contact_data['email']}, got {data.get('email')}")
            
            if not data.get('created_at'):
                raise ValueError("Response should contain created_at timestamp")
            
            return True

        return self.run_test("Contact Form Submission", "POST", "contact", 201, data=contact_data, validate_response=validate_contact_response)

    def test_contact_form_validation(self):
        """Test contact form validation with missing required fields"""
        invalid_data = {
            "email": "test@example.com"
            # Missing required name and message
        }
        
        return self.run_test("Contact Form Validation", "POST", "contact", 422, data=invalid_data)

def main():
    print("🚀 Starting Glenia y Macondo Backend API Tests")
    print("=" * 60)
    
    tester = GleniaBackendTester()
    
    # Test suite
    test_methods = [
        tester.test_root_endpoint,
        tester.test_get_categories,
        tester.test_get_category_by_slug,
        tester.test_get_invalid_category,
        tester.test_get_all_products,
        tester.test_get_products_by_category,
        tester.test_get_featured_products,
        tester.test_get_product_by_slug,
        tester.test_get_invalid_product,
        tester.test_contact_form_submission,
        tester.test_contact_form_validation,
    ]
    
    # Run all tests
    for test_method in test_methods:
        try:
            test_method()
        except Exception as e:
            print(f"❌ Test {test_method.__name__} crashed: {str(e)}")
            tester.tests_run += 1

    # Print final results
    print("\n" + "=" * 60)
    print(f"📊 FINAL RESULTS")
    print(f"   Tests run: {tester.tests_run}")
    print(f"   Tests passed: {tester.tests_passed}")
    print(f"   Success rate: {(tester.tests_passed/tester.tests_run*100):.1f}%" if tester.tests_run > 0 else "0%")
    
    # List failed tests
    failed_tests = [r for r in tester.results if not r['success']]
    if failed_tests:
        print(f"\n❌ FAILED TESTS ({len(failed_tests)}):")
        for test in failed_tests:
            error_msg = test.get('error', f"Status {test.get('status_code')} != {test.get('expected_status')}")
            print(f"   - {test['name']}: {error_msg}")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())