import fetch from "node-fetch";
import { expect } from "chai";
import Ajv from "ajv";
import schema_getUser from "../Schema/getUserSchema.js";
import schema_postUser from "../Schema/postUserSchema.js";

const ajv = new Ajv();

describe("API Tests Suite", function () {
  const baseURL = "https://reqres.in";

  it("CREATE - Create User Baru", async function () {
    const newPost = {
      email: "eve.holt@reqres.in",
      password: "pistol",
    };

    const response = await fetch(`${baseURL}/api/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "reqres_1a15aae35856499981baa309a51a86d9",
      },
      body: JSON.stringify(newPost),
    });

    expect(response.status).to.equal(200);
    const responseData = await response.json();
    expect(responseData).to.have.property("id");
    expect(responseData).to.have.property("token");

    // Validasi response dengan JSON Schema
    const valid = ajv.validate(schema_postUser, responseData);
    expect(valid, "Response does not match schema").to.be.true;
  });

  it("GET - Get User", async function () {
    const response = await fetch(`${baseURL}/api/users/4`, {
      method: "GET",
      headers: {
        
        "x-api-key": "reqres_1a15aae35856499981baa309a51a86d9",
      },
    });

    expect(response.status).to.equal(200);
    const responseData = await response.json();
    expect(responseData.data).to.have.property("id");

    // Validasi response dengan JSON Schema
    const valid = ajv.validate(schema_getUser, responseData);
    expect(valid, "Response does not match schema").to.be.true;
  });
});