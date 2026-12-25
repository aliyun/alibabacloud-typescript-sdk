// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetChunkMediaUrlRequest extends $dara.Model {
  /**
   * @remarks
   * The media access token. Pass the mediaToken returned during chunk retrieval or query exactly as it is. Pass only one non-empty value with a maximum length of 512 characters. The token is valid for 15 minutes. After it expires, retrieve or query the chunk again. Do not pass the chunkToken used for editing chunks.
   * 
   * This parameter is required.
   * 
   * @example
   * ev1.asset-example.1.1797387240.****
   */
  mediaToken?: string;
  /**
   * @remarks
   * The media format to download. This parameter is optional. If specified, only one uppercase value is allowed.
   * 
   * - `IMAGE`: Applicable to image chunks. Returns an image by default.
   * - `CLIP`: Applicable to audio and video chunks. Returns an audio or video clip by default.
   * - `FRAME`: Applicable only to video chunks with representative frames. Returns a representative frame image, which may not correspond to the exact timestamp of the search hit.
   * 
   * If the specified media format does not match the chunk type, or if no representative frame is available for the video clip when `FRAME` is requested, the operation returns `404 Resource.NotFound`.
   * 
   * @example
   * FRAME
   */
  mediaVariant?: string;
  static names(): { [key: string]: string } {
    return {
      mediaToken: 'mediaToken',
      mediaVariant: 'mediaVariant',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mediaToken: 'string',
      mediaVariant: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

