// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeOperation extends $dara.Model {
  /**
   * @remarks
   * The knowledge base document ID.
   * 
   * @example
   * bkd_example001
   */
  documentId?: string;
  /**
   * @remarks
   * The processing status after the material operation.
   * 
   * @example
   * PARSING
   */
  status?: string;
  /**
   * @remarks
   * The task ID used to query the processing progress.
   * 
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

