
  <!-- Breadcumb Section    S T A R T -->
    <div class="breadcumb">
        <div class="container">
            <div class="breadcumb-wrapper">
                <div class="breadcumb-bg">
                    <img src="assets/images/shape/breadcumbBg1_1.png" alt="shape">
                </div>
                <div class="page-heading">
                    <h1 class="wow fadeInUp" data-wow-delay=".3s"><?php if(isset($page_title)&&!empty($page_title)) { echo $page_title; } ?></h1>
                    <ul class="breadcrumb-items wow fadeInUp" data-wow-delay=".5s">
                        <li>
                            <a href="index.php">
                                Home
                            </a>
                        </li>
                        <li>
                            <i class="fas fa-chevron-right"></i>
                        </li>
                        <li>
                            <?php if(isset($page_title)&&!empty($page_title)) { echo $page_title; } ?>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>

