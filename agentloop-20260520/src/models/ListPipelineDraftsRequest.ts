// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPipelineDraftsRequest extends $dara.Model {
  /**
   * @remarks
   * The draft type. Valid values: DRAFT (unpublished drafts) and PUBLISHED (published snapshots). Default value: DRAFT.
   * 
   * @example
   * DRAFT
   */
  draftType?: string;
  /**
   * @remarks
   * The maximum number of drafts to return in this request. Default value: 20. Maximum value: 50. If you set this parameter to 0, the default value is used. If you set this parameter to a value greater than 50, the maximum value 50 is used.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The reserved pagination parameter. The current version does not support pagination. Omit this parameter.
   * 
   * @example
   * ""
   */
  nextToken?: string;
  /**
   * @remarks
   * The name of the associated pipeline. If this parameter is not specified or is empty, newly created drafts are queried.
   * 
   * @example
   * my-pipeline
   */
  pipelineName?: string;
  static names(): { [key: string]: string } {
    return {
      draftType: 'draftType',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      pipelineName: 'pipelineName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      draftType: 'string',
      maxResults: 'number',
      nextToken: 'string',
      pipelineName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

