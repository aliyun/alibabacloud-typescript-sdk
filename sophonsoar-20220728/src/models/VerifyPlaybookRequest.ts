// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VerifyPlaybookRequest extends $dara.Model {
  /**
   * @remarks
   * The UUID of the playbook.
   * >Call the [DescribePlaybooks](~~DescribePlaybooks~~) operation to obtain this parameter.
   * Note: You must specify at least one of PlaybookUuid and TaskFlow. You can call the DescribePlaybooks operation to obtain a valid PlaybookUuid.
   * 
   * @example
   * 9fcd3829-80ff-4681-be1e-4d2662c35fed
   */
  playbookUuid?: string;
  /**
   * @remarks
   * The XML configuration of the playbook.
   * 
   * @example
   * <?xml version="1.0" encoding="UTF-8"?><bpmn:definitions xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" targetNamespace="http://bpmn.io/schema/bpmn" id="Definitions_1"><bpmn:process id="Process_1" isExecutable="false"><bpmn:startEvent id="StartEvent_1"/></bpmn:process><bpmndi:BPMNDiagram id="BPMNDiagram_1"><bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="Process_1"><bpmndi:BPMNShape id="_BPMNShape_StartEvent_2" bpmnElement="StartEvent_1"><dc:Bounds height="36.0" width="36.0" x="173.0" y="102.0"/></bpmndi:BPMNShape></bpmndi:BPMNPlane></bpmndi:BPMNDiagram></bpmn:definitions>
   */
  taskFlow?: string;
  static names(): { [key: string]: string } {
    return {
      playbookUuid: 'PlaybookUuid',
      taskFlow: 'TaskFlow',
    };
  }

  static types(): { [key: string]: any } {
    return {
      playbookUuid: 'string',
      taskFlow: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

