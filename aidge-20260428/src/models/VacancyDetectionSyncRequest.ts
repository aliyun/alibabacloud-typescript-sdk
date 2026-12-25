// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VacancyDetectionSyncRequest extends $dara.Model {
  /**
   * @remarks
   * The image to be detected. Only HTTPS image URLs that are publicly accessible are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * https://img.alicdn.com/shelf.jpg
   */
  image?: string;
  /**
   * @remarks
   * The image input type.
   * 
   * This parameter is required.
   * 
   * @example
   * url
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      image: 'Image',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      image: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

