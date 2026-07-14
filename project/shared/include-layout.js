/**
 * Tu dong chen header/footer dung chung (cung thiet ke voi trang chu) vao
 * dau/cuoi <body> cua tung trang con, de khong phai copy-paste markup vao moi file.
 * Chi can 2 dong trong moi trang:
 *   <link rel="stylesheet" href="/shared/layout.css">
 *   <script src="/shared/include-layout.js"></script>
 *
 * Header/footer partial dung link dang "/index.html", "/Hai/...", "/Thuan/..."
 * tinh tu goc thu muc client/. Nhung server co the mount client/ o goc web
 * (vi du chay "npx serve client") hoac o duoi mot thu muc con (vi du VS Code
 * Live Server mo ca repo thi client/ nam o "/client/"). De khong phu thuoc
 * vao cach server duoc mount, script tu suy ra "client root" that su tu chinh
 * URL cua no (luon nam o "<root>/shared/include-layout.js"), roi vien lai moi
 * link "/..." trong partial cho khop.
 */
(function () {
  var scriptSrc = document.currentScript.src;
  var CLIENT_ROOT = scriptSrc.slice(0, scriptSrc.indexOf("/shared/include-layout.js"));

  function rewriteRootLinks(node) {
    node.querySelectorAll("[href^='/']").forEach(function (el) {
      el.setAttribute("href", CLIENT_ROOT + el.getAttribute("href"));
    });
    node.querySelectorAll("[src^='/']").forEach(function (el) {
      el.setAttribute("src", CLIENT_ROOT + el.getAttribute("src"));
    });
  }

  /**
   * Bat dropdown bang su kien mouseenter/mouseleave thuc su, thay vi CSS :hover
   * thuan tuy. Ly do: neu chi dung :hover, sau khi bam 1 link ben trong dropdown,
   * chuot khong di chuyen nen van dang "hover" dung vi tri do tren trang moi vua
   * dieu huong toi (header giong het, cung vi tri) - dropdown se tu mo lai va che
   * mat noi dung.
   *
   * Ngay sau khi trang moi load xong, trinh duyet co the tu ban mouseenter/mouseover
   * dua theo vi tri chuot hien tai de dong bo trang thai hover, du nguoi dung khong
   * he nhuc nhich chuot - day chinh la truong hop cac link dieu huong sang trang
   * khac (vi du "Bánh cookies - croissant"). Dung 2 lop chan de loai bo truong
   * hop nay:
   *   1) Khoa 500ms ngay sau khi trang load - bat ky mouseenter nao trong khoang
   *      do deu bi bo qua, bat ke that hay "gia".
   *   2) Kiem tra event.movementX/Y: mouseenter "gia" do trinh duyet tu tinh
   *      thuong co movementX/Y = 0 (khong co dich chuyen chuot that su), trong
   *      khi chuot nguoi dung di chuyen that thi luon khac 0.
   */
  function initHeaderDropdowns(headerEl) {
    var readyAt = Date.now() + 500;

    headerEl.querySelectorAll(".has-dropdown").forEach(function (li) {
      li.addEventListener("mouseenter", function (event) {
        var isPastGracePeriod = Date.now() >= readyAt;
        var hasRealMovement = event.movementX !== 0 || event.movementY !== 0;
        if (isPastGracePeriod || hasRealMovement) li.classList.add("is-open");
      });
      li.addEventListener("mouseleave", function () {
        li.classList.remove("is-open");
      });
    });
  }

  function injectPartial(url, selector, position, onInserted) {
    fetch(url)
      .then(function (res) {
        return res.text();
      })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        var node = doc.querySelector(selector);
        if (!node) return;
        rewriteRootLinks(node);
        document.body.insertAdjacentElement(position, node);
        if (onInserted) onInserted(node);
      })
      .catch(function (err) {
        console.error("Khong the tai " + url, err);
      });
  }

  /**
   * Nhieu trang cua Hai/Thuan dung "body { display:flex; justify-content:center; ... }"
   * de tu can giua noi dung cua rieng ho (luc do body chi co dung 1 con).
   * Khi minh chen them <header>/<footer> lam con truc tiep cua <body>, kieu flex
   * do lam header/noi-dung/footer bi xep ngang hang thay vi xep chong doc.
   * Cach xu ly: gom toan bo noi dung goc cua trang vao 1 wrapper, "chuyen" nguyen
   * style layout ma body dang co sang wrapper do, roi dua body ve display:block
   * binh thuong de header/wrapper/footer xep doc nhu mong doi.
   */
  function normalizeBodyLayout() {
    var bodyStyle = getComputedStyle(document.body);
    var propsToCopy = [
      "display", "flexDirection", "justifyContent", "alignItems", "gap",
      "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "minHeight",
    ];

    var wrapper = document.createElement("div");
    propsToCopy.forEach(function (prop) {
      wrapper.style[prop] = bodyStyle[prop];
    });

    while (document.body.firstChild) {
      wrapper.appendChild(document.body.firstChild);
    }
    document.body.appendChild(wrapper);
    document.body.style.display = "block";
    document.body.style.padding = "0";

    // Nhieu trang (menu, san pham dong goi...) dung layout "full-bleed" khong
    // gioi han be rong, nen tren man hinh rong se tran sat le trai/phai thay vi
    // can giua nhu trang chu (max-width 1280px). Bo them 1 khung gioi han o
    // ngoai cung de dong bo cam giac voi trang chu, khong doi layout ben trong.
    wrapper.style.maxWidth = "1280px";
    wrapper.style.width = "100%";
    wrapper.style.marginLeft = "auto";
    wrapper.style.marginRight = "auto";

    // Mot so trang (Hai/Thuan) gan san href/src tuyet doi dang "/Thuan/..."
    // ngay trong noi dung goc cua ho (khong chi trong header/footer duoc chen).
    // Vien lai cho khop CLIENT_ROOT giong het header/footer, de khong vo khi
    // deploy o mot subpath khac (vi du GitHub Pages: user.github.io/repo/...).
    rewriteRootLinks(wrapper);
  }

  function start() {
    normalizeBodyLayout();
    injectPartial(CLIENT_ROOT + "/shared/header.html", "header", "afterbegin", initHeaderDropdowns);
    injectPartial(CLIENT_ROOT + "/shared/footer.html", "footer", "beforeend");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
