/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.animation-range'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-range: normal;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.animation-range.normal',
        '"normal" value specified as animation-range',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-range',
      ),
    },
    {
      code: stripIndent`
        #id {
          animation-range: normal;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'types.timeline-range-name',
        'timeline range name',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/timeline-range-name',
      ),
    },
  ],
});
