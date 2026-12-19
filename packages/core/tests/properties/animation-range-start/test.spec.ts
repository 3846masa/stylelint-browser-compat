/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id { animation-range-start: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 28,
      message: messages.rejected(
        'properties.animation-range-start',
        '"animation-range-start" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-range-start',
      ),
    },
    {
      code: stripIndent`
        #id { animation-range-start: red; }
      `,
      line: 1,
      column: 30,
      endLine: 1,
      endColumn: 33,
      message: messages.rejected(
        'types.timeline-range-name',
        'timeline range name',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/timeline-range-name',
      ),
    },
  ],
});
