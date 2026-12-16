// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCodeReviewRequest extends $dara.Model {
  /**
   * @remarks
   * The review description. The maximum length is 1,024 characters.
   * 
   * @example
   * Code review
   */
  description?: string;
  /**
   * @remarks
   * The ID of a single deployment pipeline run.
   * 
   * This parameter is required.
   * 
   * @example
   * pipeline-id
   */
  pipelineRunId?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 23620
   */
  projectId?: number;
  /**
   * @remarks
   * The reviewers. Specify at least one account. Separate multiple accounts with commas (,). After duplicate accounts are removed, the comma-separated list can be up to 512 characters long.
   * 
   * This parameter is required.
   * 
   * @example
   * 1234567890123456,2345678901234567
   */
  reviewers?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      pipelineRunId: 'PipelineRunId',
      projectId: 'ProjectId',
      reviewers: 'Reviewers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      pipelineRunId: 'string',
      projectId: 'number',
      reviewers: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

