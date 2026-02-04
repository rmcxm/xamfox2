<provider store="{store}">
<browserrouter> --> Note that you don't need browserHistory anymore as I said before
<app>
<switch>
<route path="/login" component="{Login}"/>
<route path="/signup" component="{Signup}"/>
<route path="/widgets" component="{Widgets}"/>
</switch>
</app>
</browserrouter>
</provider>
