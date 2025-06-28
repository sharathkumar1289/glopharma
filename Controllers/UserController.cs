using GlowPharma.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Text;
using System.Text.Json;

namespace GlowPharma.Controllers
{
    public class UserController : Controller
    {
        public IActionResult Login() => View();

        [HttpPost]
        public async Task<JsonResult> LoginUser(string username, string password)
        {
            var loginPayload = new
            {
                userID = 0,
                firstName = username,
                lastName = "",
                password = password,
                contactNumber = "",
                emailID = "",
                address = "",
                role = "",
                isActive = true,
                createdDate = DateTime.UtcNow
            };

            var json = JsonSerializer.Serialize(loginPayload);
            var content = new StringContent(json, Encoding.UTF8, "application/json");

            using var client = new HttpClient();
            client.BaseAddress = new Uri("http://localhost:5201/");

            var response = await client.PostAsync("api/Login/login", content);

            if (!response.IsSuccessStatusCode)
                return Json(new { success = false, message = "Login failed." });

            var responseBody = await response.Content.ReadAsStringAsync();

            var jsonDoc = JsonDocument.Parse(responseBody);
            var user = jsonDoc.RootElement.GetProperty("user");

            string role = user.GetProperty("role").GetString();
            string name = user.GetProperty("firstName").GetString();

            HttpContext.Session.SetString("UserRole", role);
            HttpContext.Session.SetString("UserName", name);

            return Json(new { success = true, role });
        }

        public IActionResult Logout()
        {
            HttpContext.Session.Clear();
            return RedirectToAction("Login");
        }
    }
}
