import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.view-timeline-axis'] }, browserslist: 'chrome 114' }],
  reject: [
    {
      code: stripIndent`
        #id {
          view-timeline-axis: inline(1px);
        }
      `,
      column: 23,
      endColumn: 34,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.view-timeline-axis.inline',
        '"inline()" function specified as view-timeline-axis',
        'Chrome 114',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-timeline-axis',
      ),
    },
  ],
});
