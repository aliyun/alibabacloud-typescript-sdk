// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeClaim extends $dara.Model {
  /**
   * @example
   * 标准版服务每月 2,000 元起。
   */
  claim?: string;
  /**
   * @example
   * 标准版服务每月 2,000 元起，含基础实施支持。
   */
  excerpt?: string;
  /**
   * @example
   * bkd_example001
   */
  sourceId?: string;
  /**
   * @example
   * 标准版服务手册
   */
  sourceTitle?: string;
  static names(): { [key: string]: string } {
    return {
      claim: 'Claim',
      excerpt: 'Excerpt',
      sourceId: 'SourceId',
      sourceTitle: 'SourceTitle',
    };
  }

  static types(): { [key: string]: any } {
    return {
      claim: 'string',
      excerpt: 'string',
      sourceId: 'string',
      sourceTitle: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

