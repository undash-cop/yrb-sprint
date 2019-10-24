    // -------   Mail Send ajax

     $(document).ready(function() {
        var form = $('#myForm'); // contact form
        var submit = $('.submit-btn'); // submit button
        var alert = $('.alert-msg'); // alert div for show alert message

        // form submit event
        form.on('submit', function(e) {
            e.preventDefault(); // prevent default form submit

            $.ajax({
                url: 'https://docs.google.com/forms/d/e/1FAIpQLSd4Fj2z2YFdGMuc52YVxgUadx_zyFbEVeglFMRszfQzgvkD2w/formResponse', // form action url
                type: 'POST', // form submit method get/post
                dataType: 'html', // request type html/json/xml
                data: form.serialize(), // serialize form data
                beforeSend: function() {
                    alert.fadeOut();
                    $(".alert-msg").addClass("show");
                    submit.html('Sending....'); // change submit button text
                },
                success: function(data) {
                    console.log(data)
                    alert.html(data).fadeIn(); // fade in response data
                    form.trigger('reset'); // reset form
                    $(".alert-msg").removeClass("show");
                    submit.attr("style", "display: none !important");; // reset submit button text
                },
                error: function(e) {
                    console.log(e)
                    form.trigger('reset'); // reset form
                    $(".alert-msg").removeClass("show");
                    submit.attr("style", "display: none !important");; // reset submit button text
                }
            });
        });
    });


    // -------   Email Subscription ajax

    $(document).ready(function() {
        var form = $('#SubscriptionMailer'); // contact form
        var submit = $('.submit-btn'); // submit button
        var alert = $('.send-subscription'); // alert div for show alert message

        // form submit event
        form.on('submit', function(e) {
            e.preventDefault(); // prevent default form submit

            $.ajax({
                url: 'https://docs.google.com/forms/d/e/1FAIpQLSdyOKT0AtxlI5T9azx7tsiwheR32fa42-Dz5iWOFeaBtdpo6Q/formResponse', // form action url
                type: 'POST', // form submit method get/post
                dataType: 'html', // request type html/json/xml
                data: form.serialize(), // serialize form data
                beforeSend: function() {
                    alert.fadeOut();
                    $(".send-subscription").addClass("show");
                    submit.html('Sending....'); // change submit button text
                },
                success: function(data) {
                    console.log(data)
                    alert.html(data).fadeIn(); // fade in response data
                    form.trigger('reset'); // reset form
                    $(".send-subscription").removeClass("show");
                    submit.attr("style", "display: none !important");; // reset submit button text
                },
                error: function(e) {
                    console.log(e)
                    form.trigger('reset'); // reset form
                    $(".send-subscription").removeClass("show");
                    submit.attr("style", "display: none !important");; // reset submit button text
                }
            });
        });
    });