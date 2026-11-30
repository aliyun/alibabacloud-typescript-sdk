// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InsertMediaToSearchLibRequest extends $dara.Model {
  /**
   * @remarks
   * The information about the image set. This parameter is supported only in IP camera scenarios. The MediaType parameter must be set to video.
   * 
   * @example
   * {
   *     "images": [
   *         "oss://[example-bucket-]/[object_path-]xxx1.jpg",
   *         "oss://[example-bucket-]/[object_path-]xxx2.jpg",
   *         "oss://[example-bucket-]/[object_path-]xxx3.jpg",
   *         "oss://[example-bucket-]/[object_path-]xxx4.jpg"
   *     ]
   * }
   */
  imagesInput?: string;
  /**
   * @remarks
   * The URL of the video, audio, or image file to be added to the library. Do not use temporary URLs, and ensure that the source file is accessible.
   * 
   * > Ensure that the file name is correct and the bucket is in the same region where the API is called. Otherwise, the file may not be found or the API call may fail.
   * > - OSS URL (recommended): oss://[bucket name]/[file path], such as oss://[example-bucket-****]/[object_path-****].
   * > - HTTP URL: a publicly downloadable URL, such as http://example-test-****.mp4.
   * 
   * This parameter is required.
   * 
   * @example
   * oss://[example-bucket-]/[object_path-]
   */
  input?: string;
  /**
   * @remarks
   * The ID of the media asset. The ID must be unique. If you do not specify this parameter, the system automatically generates an ID.
   * 
   * @example
   * 411bed50018971edb60b0764a0ec6***
   */
  mediaId?: string;
  /**
   * @remarks
   * The type of the media asset. Default value: video. Valid values:
   * - video: Video.
   * - image: Image.
   * - audio: Audio.
   * 
   * @example
   * video
   */
  mediaType?: string;
  /**
   * @remarks
   * The information about the media asset. The value is a JSON string. Supported fields:
   * - title: the title, of the String type.
   * - customFields: the custom fields, of the JSONObject type. This parameter cannot be modified. Supported sub-fields include intField1 of the Integer type, and strField1 and strField2 of the String type.
   * 
   * @example
   * {"title":"test","customFields":{"intField1":12,"strField1":"abc"}}
   */
  msgBody?: string;
  /**
   * @remarks
   * The namespace.
   * 
   * @example
   * name-1
   */
  namespace?: string;
  /**
   * @remarks
   * The name of the search library. You must call the CreateSearchLib operation to create the search library in advance.
   * 
   * @example
   * test1
   */
  searchLibName?: string;
  static names(): { [key: string]: string } {
    return {
      imagesInput: 'ImagesInput',
      input: 'Input',
      mediaId: 'MediaId',
      mediaType: 'MediaType',
      msgBody: 'MsgBody',
      namespace: 'Namespace',
      searchLibName: 'SearchLibName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imagesInput: 'string',
      input: 'string',
      mediaId: 'string',
      mediaType: 'string',
      msgBody: 'string',
      namespace: 'string',
      searchLibName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

