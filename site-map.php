<!DOCTYPE html>
<html lang="en">

<head>
    <?php include ("include/head.php"); ?>
</head>

<body>
    <!-- header section start -->
    <?php include ("include/header.php"); ?>
    <!-- header section end -->
    <style>
        .site-map {
            padding: clamp(40px, 5.781vw, 111px) 0;
        }
    ul.counter {
        counter-reset: count;
        display: flex;
        flex-wrap: wrap;
        margin: 0 -15px;
        row-gap: 30px;
    }

    ul.counter li {
        width: 33.3333%;
        padding: 0 15px;
        counter-increment: count;
        position: relative;
        display: flex;
        align-items: center;
        color: #0751a5;
    }

    ul.counter li a {
        font-size: 18px;
        line-height: 1;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        color: currentColor;
        transition: all 0.3s ease-in-out;
        text-transform: capitalize;
    }

    ul.counter li a:before {
        font-size: 16px;
        line-height: 1;
        display: grid;
        place-items: center;
        content: ""counter(count);
        width: 28px;
        height: 28px;
        border: 1px solid currentColor;
        margin-right: 10px;
        border-radius: 100%;
        transition: all 0.3s ease-in-out;
    }
    ul.counter li a:hover::before {
        color: #fff;
        background: #0751a5;
    }
    </style>
    <!-- banner -->
    <div class="inner-banner" style="background-image: url(./assets/images/about-us-bg.jpg);">
    <div class="container">
      <h1 class="h1">Site Map</h1>
      <nav style="--bs-breadcrumb-divider: '>';" aria-label="breadcrumb">
        <ol class="breadcrumb">
          <li class="breadcrumb-item"><a href="#">Home</a></li>
          <li class="breadcrumb-item active" aria-current="page">Site Map</li>
        </ol>
      </nav>
    </div>
  </div>
    <!-- banner -->
    <div class="section site-map">
        <div class="container">
            <ul class="counter">
                <li>
                    <a href="index.php">Home</a>
                </li>
                <li>
                    <a href="about.php">About</a>
                </li>
            </ul>
        </div>
    </div>
    <!--Footer Start-->
    <?php include("include/footer.php"); ?>
    <?php include("include/script.php"); ?>
    <!--Footer End-->
</body>

</html>