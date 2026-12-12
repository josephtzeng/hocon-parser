function formatParsedUrl (u, parseQueryString)
{
    return _.parseUrl (u, parseQueryString).format ();
}


test.func (formatParsedUrl, "parseUrl ().format ()")
    .should ("parse and format the URL %s into an object containing %j")
    .given ("")
    .returns ("")

    .given ("content")
    .returns ("content")

    .given ("file:a.txt")
    .returns ("file:a.txt")

    .given ("http://a.b.c")
    .returns ("http://a.b.c/")

    .given ("http://user:pass@a.b.c")
    .returns ("http://user:pass@a.b.c/")

    .given ("http://a.b.c/query?t=s#abc", true)
    .returns ("http://a.b.c/query?t=s#abc")

    .given ("http://a.b.c/query?t=s#abc")
    .returns ("http://a.b.c/query?t=s#abc")

    .given ("unsupported://C:\\folder\\file")
    .returns ("unsupported://C:/folder/file")

    .given ("unsupported://C:\\folder\\file", true)
    .returns ("unsupported://C:/folder/file")
;
