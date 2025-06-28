using Microsoft.AspNetCore.Mvc;

public class HomeController : Controller
{
    public IActionResult Dashboard()
    {
        if (string.IsNullOrEmpty(HttpContext.Session.GetString("UserRole")))
            return RedirectToAction("Login", "User");

        return View();
    }
}
