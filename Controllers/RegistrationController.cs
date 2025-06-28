using Microsoft.AspNetCore.Mvc;

namespace GlowPharma.Controllers
{
    public class RegistrationController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
        public IActionResult Vendor()
        {
            return View();
        }
    }
}
