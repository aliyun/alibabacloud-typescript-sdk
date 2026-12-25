// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTagsResponseBodyTag extends $dara.Model {
  /**
   * @remarks
   * The reserved field for the tag name. This field may be empty if the current update is successful.
   * 
   * @example
   * Reviewed
   */
  tag?: string;
  static names(): { [key: string]: string } {
    return {
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tag: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateTagsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The reserved field for the number of entries per page. Pagination is not required for updating tags, so this field may be empty.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The reserved token for the next page. Pagination is not required for updating tags, so this field may be empty.
   * 
   * @example
   * AAAAASLVeIxed4466E0LVmGkzwS6hJKd9DGVGMDRM6Lu****
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used for troubleshooting.
   * 
   * @example
   * 4A15D31E-B38B-5F7F-8DC0-1C74408875AA
   */
  requestId?: string;
  /**
   * @remarks
   * The response object for the tag update. The current API operation does not return the updated tag list. Use ListTags to query the tags.
   */
  tag?: UpdateTagsResponseBodyTag;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      tag: UpdateTagsResponseBodyTag,
    };
  }

  validate() {
    if(this.tag && typeof (this.tag as any).validate === 'function') {
      (this.tag as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

