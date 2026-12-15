// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class WebFetchResponseBody extends $dara.Model {
  /**
   * @remarks
   * The content of the web page.
   * 
   * @example
   * Spring Boot makes it easy to create stand-alone, production-grade Spring based Applications.
   */
  content?: string;
  /**
   * @remarks
   * The actual output format. Valid values:
   * 
   * - **markdown**: Markdown format
   * 
   * - **html**: HTML format
   * 
   * - **text**: plain text format
   * 
   * @example
   * markdown
   */
  contentFormat?: string;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * ErrorMessage Code
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * ErrorMessage Example
   */
  errorMessage?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The Base64-encoded string of the original image. This parameter is returned when the input URL points to an image.
   * 
   * @example
   * iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jZ1sAAAAASUVORK5CYII=
   */
  imageBase64?: string;
  /**
   * @remarks
   * The media type of the original image, such as image/png or image/jpeg.
   * 
   * @example
   * image/png
   */
  imageContentType?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A30D0930-xxxx-xxxx-xxxx-C2C661CC8B58
   */
  requestId?: string;
  /**
   * @remarks
   * The Base64-encoded string of the web page screenshot.
   * 
   * @example
   * iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jZ1sAAAAASUVORK5CYII=
   */
  screenshotBase64?: string;
  /**
   * @remarks
   * The media type of the web page screenshot, such as image/jpeg.
   * 
   * @example
   * image/jpeg
   */
  screenshotContentType?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The title of the web page.
   * 
   * @example
   * Spring Boot
   */
  title?: string;
  /**
   * @remarks
   * The URL of the web page.
   * 
   * @example
   * https://xxxx/projects/spring-boot
   */
  url?: string;
  /**
   * @remarks
   * The URL classification result. Valid values:
   * - **static_html**: static HTML page
   * - **dynamic_js**: SPA page that requires JavaScript rendering
   * - **audio**: audio file
   * - **video**: video file
   * - **document**: document file, such as PDF, Word, PPT, or Excel
   * - **unknown**: unrecognized
   * 
   * @example
   * static_html
   */
  urlType?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      contentFormat: 'ContentFormat',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      httpStatusCode: 'HttpStatusCode',
      imageBase64: 'ImageBase64',
      imageContentType: 'ImageContentType',
      requestId: 'RequestId',
      screenshotBase64: 'ScreenshotBase64',
      screenshotContentType: 'ScreenshotContentType',
      success: 'Success',
      title: 'Title',
      url: 'Url',
      urlType: 'UrlType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      contentFormat: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      httpStatusCode: 'number',
      imageBase64: 'string',
      imageContentType: 'string',
      requestId: 'string',
      screenshotBase64: 'string',
      screenshotContentType: 'string',
      success: 'boolean',
      title: 'string',
      url: 'string',
      urlType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

