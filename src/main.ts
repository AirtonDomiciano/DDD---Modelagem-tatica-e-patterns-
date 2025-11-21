import { Address } from "./entity/adress";
import { Customer } from "./entity/customers";
import Order from "./entity/order";
import OrderItem from "./entity/order_items";

// Faz parte de um agregado Customer
let customer = new Customer("1", "Airton Domiciano");
const address = new Address("Rua tal", 123, "00000-000", "São Paulo");
customer.setAddress(address);
customer.activate();

// Faz parte de um agregado Order
const item1 = new OrderItem("1", "Item 1", 10);
const item2 = new OrderItem("2", "Item 2", 20);
const order  = new Order("1", customer._id, [item1, item2]);