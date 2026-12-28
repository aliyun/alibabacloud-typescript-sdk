// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OneMetaKnowledgeBase extends $dara.Model {
  /**
   * @remarks
   * The creator.
   * 
   * @example
   * 20464374909***
   */
  creator?: string;
  /**
   * @remarks
   * The knowledge base description.
   * 
   * @example
   * order knowledgebase
   */
  description?: string;
  /**
   * @remarks
   * The knowledge base scope.
   * 
   * @example
   * vehicle
   */
  domain?: string;
  /**
   * @remarks
   * The additional information of the knowledge base.
   * 
   * @example
   * {"keywords":"sales,vehicle brand"}
   */
  extraInfo?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-05-14 11:30:00
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 2026-05-14 11:30:39
   */
  gmtModified?: string;
  /**
   * @remarks
   * The knowledge base UUID.
   * 
   * @example
   * kb-***
   */
  kbUuid?: string;
  /**
   * @remarks
   * The knowledge base name.
   * 
   * @example
   * order_kb
   */
  name?: string;
  /**
   * @remarks
   * The knowledge base status. Valid values:
   * - 0: No data
   * - 1: Available
   * 
   * @example
   * 1
   */
  state?: number;
  /**
   * @remarks
   * The knowledge base tags.
   * 
   * @example
   * 4phsj52f81ymlm***
   */
  tag?: string;
  static names(): { [key: string]: string } {
    return {
      creator: 'Creator',
      description: 'Description',
      domain: 'Domain',
      extraInfo: 'ExtraInfo',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      kbUuid: 'KbUuid',
      name: 'Name',
      state: 'State',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creator: 'string',
      description: 'string',
      domain: 'string',
      extraInfo: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      kbUuid: 'string',
      name: 'string',
      state: 'number',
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

