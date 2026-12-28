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
   * The media variant to download. This parameter is optional. If specified, only one uppercase value is allowed.
   * 
   * - IMAGE: Applies to image chunks and returns an image by default.
   * - CLIP: Applies to audio and video chunks and returns an audio or video clip by default.
   * - FRAME: Applies only to video chunks with representative frames and returns a representative frame image. The image may not correspond to the exact time point matched in the search.
   * 
   * If the specified media variant does not match the chunk type, or if a video clip has no available representative frame when FRAME is requested, the operation returns 404 Resource.NotFound.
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

