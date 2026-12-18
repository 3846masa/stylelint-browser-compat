import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.font-synthesis-position'] }, browserslist: 'firefox 117' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-synthesis-position: none(1px);
        }
      `,
      column: 28,
      endColumn: 37,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-synthesis-position.none',
        '"none()" function specified as font-synthesis-position',
        'Firefox 117',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-position',
      ),
    },
  ],
});
