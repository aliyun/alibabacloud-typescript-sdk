// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLiveTranscodeTemplatesRequest extends $dara.Model {
  /**
   * @remarks
   * The template category. Valid values:
   * - system: System.
   * - customized: Custom.
   * 
   * @example
   * customized
   */
  category?: string;
  /**
   * @remarks
   * The search keyword. You can search by template ID or name. Fuzzy match is supported for template names.
   * 
   * @example
   * my_template
   */
  keyWord?: string;
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10. Maximum value: 100.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The sort order. The results are sorted by creation time. Default value: desc. Valid values:
   * - asc: Ascending.
   * - desc: Descending.
   * 
   * @example
   * asc
   */
  sortBy?: string;
  /**
   * @remarks
   * The template type. Valid values:
   * - normal: Standard.
   * - narrow-band: Narrowband HD.
   * - audio-only: Audio-only.
   * - origin: Original quality.
   * 
   * @example
   * normal
   */
  type?: string;
  /**
   * @remarks
   * The video codec. Valid values:
   * - H.264
   * - H.265
   * 
   * @example
   * H.264
   */
  videoCodec?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      keyWord: 'KeyWord',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      sortBy: 'SortBy',
      type: 'Type',
      videoCodec: 'VideoCodec',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      keyWord: 'string',
      pageNo: 'number',
      pageSize: 'number',
      sortBy: 'string',
      type: 'string',
      videoCodec: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

