package automation;

import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.openqa.selenium.support.ui.ExpectedConditions;

import java.io.File;
import java.time.Duration;
import org.openqa.selenium.io.FileHandler;

public class Registration {

    static WebDriver driver;
    static WebDriverWait wait;

    public static void main(String[] args) throws Exception {

        driver = new ChromeDriver();
        driver.manage().window().maximize();

        driver.get("file:///D:/Frugal-registration-system/index.html");

        System.out.println("URL: " + driver.getCurrentUrl());
        System.out.println("Title: " + driver.getTitle());

        wait = new WebDriverWait(driver, Duration.ofSeconds(5));

        // ==================================================
        // FLOW A — NEGATIVE SCENARIO (Last Name Missing)
        // ==================================================

        driver.findElement(By.id("firstName")).sendKeys("John");Thread.sleep(1000);Thread.sleep(1000);
        driver.findElement(By.id("email")).sendKeys("john@gmail.com");Thread.sleep(1000);Thread.sleep(1000);
        driver.findElement(By.id("phone")).sendKeys("9876543210");Thread.sleep(1000);Thread.sleep(1000);
        driver.findElement(By.id("password")).sendKeys("Test@123");Thread.sleep(1000);Thread.sleep(1000);
        driver.findElement(By.id("confirmPassword")).sendKeys("Test@123");Thread.sleep(1000);Thread.sleep(1000);
        driver.findElement(By.id("terms")).click();Thread.sleep(1000);Thread.sleep(1000);

        driver.findElement(By.id("submitBtn")).click();

        // wait for error message
        wait.until(ExpectedConditions.visibilityOfElementLocated(
                By.id("lastNameError")));

        Thread.sleep(1000);
        takeScreenshot("error-state.png");
        Thread.sleep(1500);

        // ==================================================
        // FLOW B — POSITIVE SCENARIO (Success)
        // ==================================================

        driver.navigate().refresh();

        driver.findElement(By.id("firstName")).sendKeys("John");Thread.sleep(1000);
        driver.findElement(By.id("lastName")).sendKeys("Doe");Thread.sleep(1000);
        driver.findElement(By.id("email")).sendKeys("john@gmail.com");Thread.sleep(1000);
        driver.findElement(By.id("phone")).sendKeys("9876543210");Thread.sleep(1000);

        // Gender
        driver.findElement(
                By.cssSelector("input[name='gender'][value='Male']")
        ).click();

        // Country → State → City (MANDATORY)
        driver.findElement(By.id("country")).sendKeys("India");
        Thread.sleep(500);

        driver.findElement(By.id("state")).sendKeys("TamilNadu");
        Thread.sleep(500);

        driver.findElement(By.id("city")).sendKeys("Chennai");

        // wait until city is actually selected
        waitForCitySelection();

        // Passwords
        driver.findElement(By.id("password")).sendKeys("Test@123");
        driver.findElement(By.id("confirmPassword")).sendKeys("Test@123");

        // Terms
        driver.findElement(By.id("terms")).click();
        Thread.sleep(2000);
        // Submit
        driver.findElement(By.id("submitBtn")).click();

        // wait for success message
        wait.until(ExpectedConditions.visibilityOfElementLocated(
                By.id("successMessage")));

        Thread.sleep(2000);
        takeScreenshot("success-state.png");
        Thread.sleep(3000);

        // ==================================================
        // FLOW C — FORM LOGIC VALIDATION
        // ==================================================

        driver.navigate().refresh();

        // Weak password
        driver.findElement(By.id("password")).sendKeys("abc");
        waitForStrengthText("Weak");
        takeScreenshot("flow-c-password-weak.png");
        Thread.sleep(2000);

        // Strong password
        driver.findElement(By.id("password")).clear();
        driver.findElement(By.id("password")).sendKeys("Test123");
        waitForStrengthText("Strong");
        takeScreenshot("flow-c-password-strong.png");
        Thread.sleep(2000);

        // Wrong confirm password
        driver.findElement(By.id("confirmPassword")).sendKeys("Wrong123");
        Thread.sleep(2000);
        takeScreenshot("flow-c-password-error.png");
        Thread.sleep(3000);

        driver.quit();
        System.out.println("Automation Completed Successfully");
    }

    // ==================================================
    // WAIT FOR PASSWORD STRENGTH TEXT
    // ==================================================
    static void waitForStrengthText(String expectedText) {
        new WebDriverWait(driver, Duration.ofSeconds(5))
                .until(ExpectedConditions.textToBePresentInElementLocated(
                        By.id("strength"), expectedText));
    }

    // ==================================================
    // WAIT FOR CITY SELECTION
    // ==================================================
    static void waitForCitySelection() {
        new WebDriverWait(driver, Duration.ofSeconds(5))
                .until(d -> {
                    WebElement city = d.findElement(By.id("city"));
                    return city.getAttribute("value") != null &&
                           !city.getAttribute("value").isEmpty();
                });
    }

    // ==================================================
    // SCREENSHOT METHOD
    // ==================================================
    static void takeScreenshot(String fileName) throws Exception {

        File folder = new File("D:/Frugal-registration-system/screenshots");
        if (!folder.exists()) {
            folder.mkdirs();
        }

        File src = ((TakesScreenshot) driver)
                .getScreenshotAs(OutputType.FILE);

        FileHandler.copy(src, new File(folder, fileName));
    }
}
