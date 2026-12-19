import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.scroll-timeline-axis'] }, browserslist: 'chrome 114' }],
  reject: [
    {
      code: stripIndent`
        #id {
          scroll-timeline-axis: block(1px);
        }
      `,
      column: 25,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.scroll-timeline-axis.block',
        '"block()" function specified as scroll-timeline-axis',
        'Chrome 114',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-timeline-axis',
      ),
    },
  ],
});
