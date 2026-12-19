import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.view-timeline-inset'] }, browserslist: 'chrome 114' }],
  reject: [
    {
      code: stripIndent`
        #id {
          view-timeline-inset: auto(1px);
        }
      `,
      column: 24,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.view-timeline-inset.auto',
        '"auto()" function specified as view-timeline-inset',
        'Chrome 114',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-timeline-inset',
      ),
    },
  ],
});
