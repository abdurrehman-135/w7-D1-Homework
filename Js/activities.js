(function ($) {
  $(function () {
    var $table = $(".activities-table");
    if (!$table.length) {
      return;
    }

    var modalElement = document.getElementById("activitiesModal");
    if (!modalElement || typeof bootstrap === "undefined" || !bootstrap.Modal) {
      return;
    }

    var activitiesModal = new bootstrap.Modal(modalElement);
    var $selectedCount = $("#selectedCount");
    var $selectedMessage = $("#selectedActivitiesMessage");
    var $selectedList = $("#selectedActivitiesList");
    var selectedActivities = new Map();

    var headers = [];
    $table.find("thead th").each(function () {
      headers.push($(this).text().trim());
    });

    $table.find("tbody tr").each(function (rowIndex) {
      var $row = $(this);
      var activityType = $row.children("td").first().text().trim();

      $row
        .children("td")
        .slice(1)
        .each(function (columnOffset) {
          var $cell = $(this);
          var offerName = $cell.text().trim();
          var cliffName = headers[columnOffset + 1] || "";
          var selectionKey = rowIndex + "-" + (columnOffset + 1);

          if (offerName.toLowerCase() === "not available") {
            $cell.addClass("cell-unavailable");
            return;
          }

          $cell
            .addClass("selectable-cell")
            .attr("tabindex", "0")
            .attr("role", "button")
            .attr("aria-pressed", "false")
            .data("selection", {
              key: selectionKey,
              activityType: activityType,
              cliffName: cliffName,
              offerName: offerName,
            });
        });
    });

    function renderSelections() {
      var count = selectedActivities.size;
      $selectedCount.text(String(count));
      $selectedList.empty();

      if (count === 0) {
        $selectedMessage.text("No activities selected yet.");
        return;
      }

      $selectedMessage.text(
        count === 1 ? "1 activity selected." : count + " activities selected."
      );

      selectedActivities.forEach(function (selection) {
        $("<li>")
          .text(
            selection.offerName +
              " at " +
              selection.cliffName +
              " (" +
              selection.activityType +
              ")"
          )
          .appendTo($selectedList);
      });
    }

    function toggleSelection($cell) {
      var selection = $cell.data("selection");
      if (!selection) {
        return;
      }

      if ($cell.hasClass("is-selected")) {
        $cell.removeClass("is-selected").attr("aria-pressed", "false");
        selectedActivities.delete(selection.key);
      } else {
        $cell.addClass("is-selected").attr("aria-pressed", "true");
        selectedActivities.set(selection.key, selection);
      }

      renderSelections();
      activitiesModal.show();
    }

    $table.on("click", "td.selectable-cell", function () {
      toggleSelection($(this));
    });

    $table.on("keydown", "td.selectable-cell", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleSelection($(this));
      }
    });
  });
})(jQuery);
