import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-orientation'] }, browserslist: 'chrome 11' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-orientation: upright(1px);
        }
      `,
      column: 21,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-orientation.upright',
        '"upright()" function specified as text-orientation',
        'Chrome 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-orientation',
      ),
    },
  ],
});
