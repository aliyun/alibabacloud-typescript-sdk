// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeOperation extends $dara.Model {
  /**
   * @example
   * bkd_example001
   */
  documentId?: string;
  /**
   * @example
   * PARSING
   */
  status?: string;
  /**
   * @example
   * bwb_example001
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      documentId: 'DocumentId',
      status: 'Status',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      documentId: 'string',
      status: 'string',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

