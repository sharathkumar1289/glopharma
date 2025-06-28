using Microsoft.AspNetCore.Mvc;

namespace GlowPharma.Controllers
{
    public class WarehouseController : Controller
    {
        public IActionResult WarehouseData()
        {
            return View();
        }
    }
}
