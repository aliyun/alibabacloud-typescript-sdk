// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetChunkMediaUrlResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The MIME type of the downloaded file. The value is image/png for images and representative video frames, audio/mp4 for audio clips, and video/mp4 for video clips.
   * 
   * @example
   * image/png
   */
  contentType?: string;
  /**
   * @remarks
   * The expiration time of the download URL in RFC 3339 format. The trailing Z indicates the UTC time zone. The URL is valid for up to 15 minutes from the time it is signed. After the URL expires, call this operation again with a valid mediaToken.
   * 
   * @example
   * 2026-12-16T02:15:00Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * The temporary signed URL of the media file. Send an HTTPS GET request by using the full URL and retain all signature parameters. The bandwidth limit for each download connection is 1 MB/s. Do not publicly share or persistently store this URL.
   * 
   * @example
   * https://example.com/media/frame.png?x-oss-signature=****
   */
  mediaUrl?: string;
  static names(): { [key: string]: string } {
    return {
      contentType: 'contentType',
      expiresAt: 'expiresAt',
      mediaUrl: 'mediaUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentType: 'string',
      expiresAt: 'string',
      mediaUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetChunkMediaUrlResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. Returns SUCCESS if the request is successful, or the corresponding error code if the request fails.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The media download information returned when the request is successful, including the signed download URL, URL expiration time, and MIME type of the media file.
   */
  data?: GetChunkMediaUrlResponseBodyData;
  /**
   * @remarks
   * The HTTP status code of the request. Returns 200 if the request is successful.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The description of the request result. Returns success if the request is successful, or an error message if the request fails.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request. Provide this ID when you troubleshoot issues.
   * 
   * @example
   * A23AD6DE-D1F6-54D7-B3C6-7E0653A61D5C
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the download URL is successfully obtained. A value of true indicates success, and a value of false indicates failure.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetChunkMediaUrlResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

