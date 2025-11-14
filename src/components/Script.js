import React, { useEffect } from 'react'
import $ from 'jquery'

const Script = () => {
    useEffect(() => {
        $('.asd input:radio:checked').parent().addClass("active");
        $('.asd  input:radio').click(function () {
            $('.asd  input:not(:checked)').parent().removeClass("active");
            $('.asd  input:checked').parent().addClass("active");
        });
    })
}

export default Script